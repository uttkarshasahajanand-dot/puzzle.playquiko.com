// Display ad unit codes live in build/build.py (AD_UNITS), which writes them into the pages.
window.SITE_CONFIG = {
  gamNetworkCode: "23393188659",                      // Google Ad Manager
  gamDisplayUnits: {                                  // ad position: ad unit code in Ad Manager
    bfg_top: "playquiko.com_d1",
    bfg_quiz_start: "playquiko.com_d2",
    bfg_result: "playquiko.com_d2",
    bfg_quiz_home: "playquiko.com_d3",
    bfg_content: "playquiko.com_d3"
  },
  gamRewardedUnit: "playquiko.com_reward",
  gamInterstitialUnit: "playquiko.com_inter",
  gamGameInterstitialUnit: "playquiko.com_inter",
  analyticsId: "",     // "G-XXXXXXXXXX"
  googleAdsId: "",     // "AW-XXXXXXXXXXX"
  rewardCoins: 5       // coins given for a watched rewarded ad
};
