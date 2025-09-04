const config = require('../../lib/config');
const nodemailer = require('nodemailer');

class MailSender {
  constructor() {
    this._transporter = nodemailer.createTransport({
      host: config.nodemailer.smtpHost,
      port: config.nodemailer.smtpPort,
      auth: {
        user: config.nodemailer.smtpUser,
        pass: config.nodemailer.smtpPassword,
      },
    });
  }

  sendEmail(targetEmail, content) {
    const message = {
      from: '"Open Music Api" <openmusic.ofc@example.com>',
      to: targetEmail,
      subject: 'Ekspor Playlist Songs',
      text: 'Terlampir hasil dari ekspor playlist songs',
      attachments: [
        {
          filename: 'playlist_songs.json',
          content,
        },
      ],
    };

    return this._transporter.sendMail(message);
  }
}

module.exports = MailSender;