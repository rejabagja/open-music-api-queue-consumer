const { Pool } = require('pg');

class PlaylistsService {
  constructor() {
    this._pool = new Pool();
  }

  async getPlaylistSongs(playlistId) {
    const query = {
      text: `SELECT playlists.id, playlists.name,
            COALESCE(
                  json_agg(
                      json_build_object(
                          'id', songs.id,
                          'title', songs.title,
                          'performer', songs.performer
                      )
                  ) FILTER (WHERE songs.id IS NOT NULL),
                  '[]'::json
              ) AS songs
            FROM playlists
            LEFT JOIN playlist_songs ON playlist_songs.playlist_id = playlists.id
            LEFT JOIN songs ON songs.id = playlist_songs.song_id
            WHERE playlists.id = $1
            GROUP BY playlists.id`,
      values: [playlistId],
    };

    const result = await this._pool.query(query);
    return result.rows[0];
  }
}

module.exports = PlaylistsService;