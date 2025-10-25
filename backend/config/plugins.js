module.exports = ({ env }) => ({
  // Enable upload or AI plugins here
  upload: {
    config: {
      provider: 'local',
      providerOptions: {
        sizeLimit: 1000000,
      },
    },
  },
});
