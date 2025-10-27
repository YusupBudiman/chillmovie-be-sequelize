"use strict";

const {
  Contents,
  Genre,
  Seasons,
  Episodes,
  ContentsGenre,
} = require("../../models");
const { buildQueryOptions } = require("../../lib/query");
const { Op, fn, col, where } = require("sequelize");

// GET ALL CONTENTS
const getContents = async (req, res) => {
  try {
    const { search, genreName, jenis } = req.query;

    const {
      where: baseWhere,
      order,
      limit,
      offset,
      page,
      size,
    } = buildQueryOptions(req.query, ["judul"], "tahun_rilis");

    const whereConditions = { ...baseWhere };

    // Filter jenis (movie / series)
    if (jenis) {
      whereConditions[Op.and] = [
        where(fn("LOWER", col("jenis")), Op.like, jenis.toLowerCase()),
      ];
    }

    const includeOptions = [
      {
        model: Genre,
        as: "genres",
        through: { attributes: [] },
      },
      {
        model: Seasons,
        as: "seasons",
        include: [{ model: Episodes, as: "episodes" }],
      },
    ];

    // Filter genreName
    if (genreName) {
      includeOptions[0].where = where(fn("LOWER", col("nama_genre")), {
        [Op.like]: `%${genreName.toLowerCase()}%`,
      });
    }

    const data = await Contents.findAll({
      where: whereConditions,
      include: includeOptions,
      order,
      limit,
      offset,
    });

    return res.status(200).json({
      message: "Berhasil mengambil data konten",
      data,
      pagination: {
        page,
        size,
        total: data.length,
      },
      filters: {
        jenis: jenis || null,
        genreName: genreName || null,
        search: search || null,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

// GET CONTENT BY ID
const getContentById = async (req, res) => {
  try {
    const { id } = req.params;

    const data = await Contents.findByPk(id, {
      include: [
        { model: Genre, as: "genres", through: { attributes: [] } },
        {
          model: Seasons,
          as: "seasons",
          include: [{ model: Episodes, as: "episodes" }],
        },
      ],
    });

    if (!data) {
      return res.status(404).json({ message: "Konten tidak ditemukan" });
    }

    return res.status(200).json({
      message: "Detail konten berhasil diambil",
      data,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

// CREATE CONTENT Include Table(genre, season, episode)
const createContent = async (req, res) => {
  const t = await Contents.sequelize.transaction();
  try {
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ message: "Body request kosong" });
    }

    const {
      judul,
      jenis,
      tahun_rilis,
      durasi,
      director,
      casts,
      deskripsi,
      age_rating,
      viewers_rating,
      poster_landscape,
      poster_portrait,
      trailer,
      video_url,
      genres,
      seasons,
    } = req.body;

    // Create Content
    const newContent = await Contents.create(
      {
        judul,
        jenis,
        tahun_rilis,
        durasi,
        director,
        casts,
        deskripsi,
        age_rating,
        viewers_rating,
        poster_landscape,
        poster_portrait,
        trailer,
        video_url,
      },
      { transaction: t }
    );

    // Link Genres
    if (genres && Array.isArray(genres)) {
      const genreLinks = genres.map((gid) => ({
        contents_id: newContent.contents_id,
        genre_id: gid,
      }));
      await ContentsGenre.bulkCreate(genreLinks, { transaction: t });
    }

    // Handle Seasons & Episodes for Series
    if (jenis.toLowerCase() === "series" && Array.isArray(seasons)) {
      for (const s of seasons) {
        const newSeason = await Seasons.create(
          {
            contents_id: newContent.contents_id,
            season_number: s.season_number,
            judul_season: s.judul_season,
          },
          { transaction: t }
        );

        if (s.episodes && Array.isArray(s.episodes)) {
          const episodesData = s.episodes.map((ep) => ({
            season_id: newSeason.season_id,
            episode_number: ep.episode_number,
            judul_episode: ep.judul_episode,
            durasi: ep.durasi,
            deskripsi: ep.deskripsi,
            episode_url: ep.episode_url,
            release_date: ep.release_date,
          }));
          await Episodes.bulkCreate(episodesData, { transaction: t });
        }
      }
    }

    await t.commit();

    return res.status(201).json({
      message: "Konten beserta genre dan season berhasil dibuat",
      data: newContent,
    });
  } catch (error) {
    await t.rollback();
    console.error(error);
    return res
      .status(500)
      .json({ message: "Internal Server Error", error: error.message });
  }
};

// UPDATE CONTENT
const updateContent = async (req, res) => {
  try {
    const { id } = req.params;
    const content = await Contents.findByPk(id);

    if (!content)
      return res.status(404).json({ message: "Konten tidak ditemukan" });

    await content.update(req.body);

    return res
      .status(200)
      .json({ message: "Konten berhasil diperbarui", data: content });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

// DELETE CONTENT
const deleteContent = async (req, res) => {
  try {
    const { id } = req.params;
    const content = await Contents.findByPk(id);

    if (!content)
      return res.status(404).json({ message: "Konten tidak ditemukan" });

    await content.destroy();

    return res.status(200).json({ message: "Konten berhasil dihapus" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

module.exports = {
  getContents,
  getContentById,
  createContent,
  updateContent,
  deleteContent,
};
