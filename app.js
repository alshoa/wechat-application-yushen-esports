import updateManager from './common/updateManager';

App({
  globalData: {
    apiBaseUrl: 'http://8.162.20.211:3000/api',
    userStorageKey: 'esports_user_profile',
    orderStorageKey: 'esports_orders',
    tokenStorageKey: 'esports_token',
  },

  onLaunch: function () {},

  onShow: function () {
    updateManager();
  },
});
