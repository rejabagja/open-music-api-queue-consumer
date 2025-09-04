class Listener {
  constructor(playlistsService, mailSender) {
    this._playlistsService = playlistsService;
    this._mailSender = mailSender;

    // this.listen = this.listen.bind(this);
  }

  async listen(message) {
    try {
      console.log('Consuming message....');
      const { playlistId, targetEmail } = JSON.parse(message.content.toString());

      const playlistSongs = await this._playlistsService.getPlaylistSongs(playlistId);
      const exportedPlaylistSongs = {
        playlist: playlistSongs,
      };
      const result = await this._mailSender.sendEmail(
        targetEmail,
        JSON.stringify(exportedPlaylistSongs, null, 2)
      );
      console.log(result);
    } catch (error) {
      console.error(error);
    }
  }
}

module.exports = Listener;