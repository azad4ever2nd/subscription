import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'cmb.pb',
  name: '招商银行',
  groups: [
    {
      key: 1,
      name: '周三5折单个模式',
      desc: '261028，布局改变，如果有临时的，添加在内存订阅中应急',
      rules: [
        {
          anyMatches: [
            '@Button[text*="立即抢购"][clickable=true][visibleToUser=true] < View -n View > TextView[text*="周三5折" && text*="元代金券"][text*="哈根达斯" || text*="肯德基" || text*="喜茶" || text*="必胜客"]',
            '@Button[text*="立即抢购"][clickable=true][visibleToUser=true] < View -n View > TextView[text="（周三5折）哈根达斯50元代金券" || text="（周三5折）肯德基20元代金券" || text="（周三5折）喜茶20元代金券" ||  text="（周三5折）必胜客50元代金券"]',
            '[text="（周三5折）哈根达斯50元代金券" || text="（周三5折）肯德基20元代金券" || text="（周三5折）喜茶20元代金券" ||  text="（周三5折）必胜客50元代金券"] +n * > [text*="立即抢购"]',
          ],
          actionCd: 2500,
          resetMatch: 'match',
          action: 'clickCenter',
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
        },
      ],
    },
    {
      key: 2,
      name: '周三5折列表模式',
      desc: '261021，布局改变，如果有临时的，添加在内存订阅中应急',
      rules: [
        {
          anyMatches: [
            'View > TextView[text*="周三5折" && text*="元代金券"][text*="哈根达斯" || text*="肯德基" || text*="喜茶" || text*="必胜客"] +n TextView[text*="立即抢购"][clickable=true][visibleToUser=true]',
            'View > TextView[text="（周三5折）必胜客50元代金券" || text="（周三5折）肯德基20元代金券" ||  text="（周三5折）喜茶20元代金券" || text="（周三5折）哈根达斯50元代金券" ] +n TextView[text*="立即抢购"][clickable=true][visibleToUser=true]',
            '[text="（周三5折）必胜客50元代金券" || text="（周三5折）肯德基20元代金券" ||  text="（周三5折）喜茶20元代金券" || text="（周三5折）哈根达斯50元代金券" ] +n [text*="立即抢购"]',
          ],
          actionCd: 300,
          resetMatch: 'match',
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
        },
      ],
    },

    {
      key: 3,
      name: '抢购失败，再试一次',
      desc: '251119',
      rules: [
        {
          action: 'clickCenter',
          anyMatches: [
            '[text="抢购失败"] +2 * > [text="再试一次"]',
            '[text="抢购失败"] +n * > [text="再试一次"]',
            'TextView[text*="请稍后再试" || text^="活动太火爆了"] < View + TextView[text="刷新页面"][clickable=true][visibleToUser=true]', //261112，活动太火爆了，请稍后再试，刷新页面
          ],
          actionCd: 100,
          resetMatch: 'match',
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
        },
      ],
    },
    {
      key: 4,
      name: '抢购失败',
      desc: '251119',
      rules: [
        {
          action: 'back',
          anyMatches:
            '[text="抢购失败"] + [text="库存不足啦，感谢您的参与，换个商品试试呀"]',
          actionCd: 700,
          resetMatch: 'match',
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
        },
      ],
    },
    {
      key: 5,
      name: '卖光了',
      desc: '261105，布局改变，添加抽奖已参与',
      rules: [
        {
          action: 'back',
          forcedTime: 2000,
          actionCd: 700,
          excludeMatches: [
            'WebView[text="话题详情页"][visibleToUser=true]', //261112，排除 留言，评论
            'View > View > TextView[text="最新讨论"][visibleToUser=true]', //261112，排除 留言，评论
            'View > View > TextView[text="讨论"] + TextView[text="发布"][visibleToUser=true]', //261112，排除 留言，评论
          ],
          anyMatches: [
            'TextView[text="卖光了"] < View -n View > TextView[text*="周三5折"][text*="肯德基" || text*="喜茶" || text*="必胜客" || text*="哈根达斯"]', //只针对这几个券才会秒返回
            'View > TextView[text*="周三5折"][text*="肯德基" || text*="喜茶" || text*="必胜客" || text*="哈根达斯"] +n View > TextView[text="卖光了"]',
            'View > View > TextView[text="已参与"][visibleToUser=true]', //261105，抽奖任务已参与
          ],
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
        },
      ],
    },
    {
      key: 6, //44
      name: '超额PK，领取',
      desc: '261103',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 1,
          actionCd: 6000,
          action: 'clickCenter',
          activityIds:
            '.app.h5container.webviewcontainer.PBWebContainerActivity',
          matches:
            'WebView[text="超额PK"] > View > View > TextView[text="领取"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 7,
      name: '抽奖领任务页面，登陆后参与，click',
      desc: '261210，clickable=true',
      rules: [
        {
          resetMatch: 'match',
          matchDelay: 500, //原来1000，缩小
          forcedTime: 3000,
          actionCd: 2000, //原来800，延长，考虑到任务时间
          action: 'clickCenter',
          anyMatches: [
            'View > View > TextView[text="登录后参与"][clickable=true][visibleToUser=true]',
            'View > @View[clickable=true][visibleToUser=true] > TextView[text="登录后参与"][clickable=false]', //261210，登录后参与
            'View > @View[clickable=true][visibleToUser=true] > TextView[text^="登录后" && text$="参与"][clickable=false][visibleToUser=true]',
            //'TextView[text="0／1"] <n View + View > Button[text="加自选"][clickable=true][visibleToUser=true]',
            //'TextView[text="完成0／1"] +n View > Button[text="加自选"][clickable=true][visibleToUser=true]',
            //'TextView[text="0／1"] <n View +n Button[text="加自选"][clickable=true][visibleToUser=true]',
            //'View > View > TextView[text="完成0／1"] +n View > Button[text="加自选"][clickable=true][visibleToUser=true]',
            //'WebView >n View > Button[text="去加自选" || text="去添加" || text="加自选"][clickable=true][visibleToUser=true]',
            //'View > @View[clickable=true][visibleToUser=true] > TextView[text="参与抽奖"]',
            //'View > View > @View[clickable=true][visibleToUser=true] > TextView[text="我要抽奖"]',
            //'WebView > View > View > View > View > Button[text="加自选"][clickable=true][visibleToUser=true]',
            //'WebView > View > View > View > Button[text="加自选"][clickable=true][visibleToUser=true]',
            //'WebView > View > View > View > Button[text="去添加"][clickable=true][visibleToUser=true]',
          ],
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
        },
      ],
    },
    {
      key: 8,
      name: '抽奖领任务页面，加自选 任务，有数量限制的任务',
      desc: '270101，clickable=true，clickNode，添加 开通定投',
      rules: [
        {
          action: 'clickNode', //261104，局部无障碍
          forcedTime: 3000,
          actionCd: 2000, //延长，考虑到任务时间
          matchDelay: 500, //减小，原800
          resetMatch: 'match',
          excludeMatches: [
            'TextView[text="1／1"][visibleToUser=true]',
            'TextView[text="完成1／1"][visibleToUser=true]',
            'TextView[text="生活缴费"][vid="tvMainTitle"][visibleToUser=true]',
            'TextView[text="2／2"][visibleToUser=true]', //261214，限2个
          ],
          anyMatches: [
            'TextView[text="0／1"] <n View  +n Button[text="去添加"][clickable=true][visibleToUser=true]', //270101，
            'TextView[text="0／1"] <n View + View > Button[text="加自选"][clickable=true][visibleToUser=true]',
            'TextView[text="0／1"] <n View +n Button[text="加自选"][clickable=true][visibleToUser=true]',
            'TextView[text="0／2"] <n View +n Button[text="加自选"][clickable=true][visibleToUser=true]', //261214，限2个
            'TextView[text="1／2"] <n View +n Button[text="加自选"][clickable=true][visibleToUser=true]', //261214，限2个
            'TextView[text="0／1"] <n View +n Button[text="去关注"][clickable=true][visibleToUser=true]', //261208，抽奖任务，去关注
            'TextView[text="完成0／1"] +n View > Button[text="加自选"][clickable=true][visibleToUser=true]', //来自规则9，
            'TextView[text="0／1"] <n View +n Button[text="去开通"][clickable=true][visibleToUser=true]', //261228，开通定投
          ],
          activityIds: [
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
          ],
        },
      ],
    },
    {
      key: 9,
      name: '禁用，抽奖领任务页面，加自选 任务，规则2，action=clickNode',
      desc: '261016，clickable=true，整合到规则8',
      rules: [
        {
          action: 'clickNode',
          forcedTime: 3000,
          actionCd: 2000, //延长，考虑到任务时间
          matchDelay: 500, //减小，原800
          resetMatch: 'match',
          excludeMatches: [
            'TextView[text="1／1"]',
            '[text="完成1／1"]',
            'TextView[text="生活缴费"][vid="tvMainTitle"]',
          ],
          anyMatches: [
            'TextView[text="完成0／1"] +n View > Button[text="加自选"][clickable=true][visibleToUser=true]',
          ],
          activityIds: [
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
          ],
        },
      ],
    },
    {
      key: 10,
      name: '抽奖领任务页面，参与抽奖 or 我要抽奖',
      desc: '261214，clickable=true，添加砸金蛋',
      rules: [
        {
          forcedTime: 3000,
          actionCd: 1500, //延长，考虑到任务时间
          //matchDelay: 300, //261115，关闭测试，减小，原800
          resetMatch: 'match',
          action: 'clickCenter',
          excludeMatches: [
            //'TextView[text="1／1"]',//261208
            //'[text="完成1／1"]',//261208
            'TextView[text="生活缴费"][vid="tvMainTitle"]',
            'View > View > View > @Button[clickable=true][visibleToUser=true] + TextView[text*="恭喜"]', //261105，排除中奖后再继续抽奖
          ],
          anyMatches: [
            'View[id="live_containerDiv"] > TextView[text="邀请好友一起看"] + TextView[text="开播提醒"][clickable=true][visibleToUser=true]', //261214，开播提醒
            'View > View > @View[clickable=true][visibleToUser=true] > TextView[text="参与抽奖"]',
            'View > View > @View[clickable=true][visibleToUser=true] > TextView[text="我要抽奖"]',
            'View > View > TextView[text^="我要" && text$="抽奖"][clickable=true][visibleToUser=true]',
            'View[id="gold_2"] > View > View > View[childCount=1] > View[childCount=3] > View[index=1] > TextView[text=""][clickable=true][visibleToUser=true]', //261105，砸金蛋，指定砸中间的
          ],
          activityIds: [
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
          ],
        },
      ],
    },
    {
      key: 11,
      name: '抽奖领任务页面，加自选 任务，无数量限制',
      desc: '261214，clickable=true，action=clickCenter',
      rules: [
        {
          forcedTime: 3000,
          actionCd: 2000, //延长，考虑到任务时间
          matchDelay: 1000, //261230，800 > 500 > 1000
          resetMatch: 'match',
          action: 'clickCenter',
          excludeMatches: [
            'TextView[text="1／1"]',
            '[text="完成1／1"]',
            'TextView[text="生活缴费"][vid="tvMainTitle"]',
            'TextView[text="0／1"]',
            'TextView[text="完成0／1"]',
            'TextView[text="0／2"]', //261214，限2个
            'TextView[text="1／2"]', //261214，限2个
            'TextView[text="2／2"]', //261214，限2个
          ],
          anyMatches: [
            'WebView > View > View > View > View > Button[text="加自选"][clickable=true][visibleToUser=true]',
            'WebView > View > View > View > Button[text="加自选"][clickable=true][visibleToUser=true]', //来自规则12
            'WebView > View > View > View > View > Button[text="去添加"][clickable=true][visibleToUser=true]', //261127，新布局
            'WebView > View > View > View > Button[text="去添加"][clickable=true][visibleToUser=true]', //来自规则 13
            'WebView > View > View > View > Button[text="去加自选"][clickable=true][visibleToUser=true]', //261103，漏的，来自规则12
            'View > View > Button[text="去加自选"][clickable=true][visibleToUser=true]', //261103，漏的
          ],
          activityIds: [
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
          ],
        },
      ],
    },
    {
      key: 12,
      name: '禁用，抽奖领任务页面，加自选 任务，规则5',
      desc: '261016，clickable=true，action=clickCenter，整合到11',
      rules: [
        {
          action: 'clickNode',
          forcedTime: 3000,
          actionCd: 2000, //延长，考虑到任务时间
          matchDelay: 500, //减小，原800
          resetMatch: 'match',
          excludeMatches: [
            'TextView[text="1／1"]',
            '[text="完成1／1"]',
            'TextView[text="生活缴费"][vid="tvMainTitle"]',
            'TextView[text="0／1"]',
            'TextView[text="完成0／1"]',
            'TextView[text="0／2"]', //261214，限2个
            'TextView[text="1／2"]', //261214，限2个
            'TextView[text="2／2"]', //261214，限2个
          ],
          anyMatches: [
            'WebView > View > View > View > Button[text="加自选"][clickable=true][visibleToUser=true]',
          ],
          activityIds: [
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
          ],
        },
      ],
    },
    {
      key: 13,
      name: '禁用，抽奖领任务页面，加自选 任务（任务有次数），规则6，action=clickCenter',
      desc: '261214，clickable=true，整合到11',
      rules: [
        {
          action: 'clickCenter',
          forcedTime: 3000,
          actionCd: 2000, //延长，考虑到任务时间
          matchDelay: 500, //减小，原800
          resetMatch: 'match',
          excludeMatches: [
            'TextView[text="1／1"]',
            '[text="完成1／1"]',
            'TextView[text="生活缴费"][vid="tvMainTitle"]',
            'TextView[text="0／1"]',
            'TextView[text="完成0／1"]',
            'TextView[text="0／2"]', //261214，限2个
            'TextView[text="1／2"]', //261214，限2个
            'TextView[text="2／2"]', //261214，限2个
          ],
          anyMatches: [
            'WebView > View > View > View > Button[text="去添加"][clickable=true][visibleToUser=true]',
          ],
          activityIds: [
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
          ],
        },
      ],
    },
    {
      key: 14,
      name: '基金页面下方，添加自选1',
      desc: '261215，clickable=true',
      rules: [
        {
          action: 'clickCenter',
          matchDelay: 2000, //有没有可能，是因为页面没有加载完成，导致的误触，先测试
          //处于匹配延迟matchDelay: 1000,关闭测试
          forcedTime: 3000,
          actionCd: 2000,
          resetMatch: 'match',
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
          excludeMatches: [
            'Dialog > View > View > Button[text="我知道了"][clickable=true][visibleToUser=true]', //排除 弹窗
          ],
          anyMatches: [
            'View > @View[childCount=1][clickable=true][visibleToUser=true] > TextView[text="加自选"][clickable=false]', //261215，保险类的加自选
            'View[id="FundDetailBody"] > View > View[childCount=5] > Button[text="讨论区"] + Button[text="招财号"] + @Button[text="自选"][clickable=true][visibleToUser=true] + Button + Button', //261103，测试规则写完整，避免误点
            'View[childCount=2] > @Button[text="加自选"][clickable=true][visibleToUser=true] + Button[text="购买，点击可跳转至购买页进行产品购买"]', //261215，下方，关注 + 购买
            'View[childCount=4] > Button + @Button[text="自选"][clickable=true][visibleToUser=true] + Button + Button',
            'View  > @View[clickable=true][visibleToUser=true] > TextView[text="关注"] < View + View > TextView[text="咨询"]', //261208，下方 关注 + 咨询
            //'View[id="FundDetailBody"] > View > View > @Button[text="自选"][clickable=true][visibleToUser=true] +n Button[text="定投" || text="购买"]',
            //'WebView > View > View > View > View > Button[text="自选"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 15,
      name: '基金页面下方，添加自选2',
      desc: '261103，clickable=false',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickNode',
          //处于匹配延迟matchDelay: 1000,关闭测试matchDelay: 1000,
          forcedTime: 3000,
          actionCd: 2000,
          excludeMatches: [
            'TextView[text="1／1"]',
            '[text="完成1／1"]',
            'TextView[text="生活缴费"][vid="tvMainTitle"]',
            'TextView[text="2／2"]', //261214，限2个
          ],
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
          anyMatches: [
            'View[childCount=5] > Button[text="讨论区"] + Button[text="招财号"] + @Button[text="自选"][clickable=false][visibleToUser=true] + Button + Button',
            'View[childCount=4] > Button + @Button[text="自选"][clickable=false][visibleToUser=true] + Button + Button',
            //'WebView > View > View > View > View > TextView[text="加自选"][clickable=false][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 16,
      name: '添加自选成功，返回',
      desc: '261028',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 1000, //261115，缩短测试
          forcedTime: 3000,
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
          anyMatches: ['TextView[text="添加自选成功"][visibleToUser=true]'],
          action: 'back',
        },
      ],
    },
    {
      key: 17,
      name: '弹窗，加自选，我知道了',
      desc: '261214，fastQuery=true，添加  删除自选，直播提醒',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          anyMatches: [
            'LinearLayout > @FrameLayout[vid="rightButtonArea"] > TextView[text="完成"][vid="tvMain"]', //261130，删除自选后
            '[vid="ll_dialgo_app_gray_bg"] [vid="btn_positive"][text="我知道了"]',
            'TextView[text="通知推送打开提醒"][vid="alertTitle"] <<n LinearLayout +n LinearLayout > TextView[text="关闭"] + TextView[text="开启"][vid="buttonPositive"]', //261214，弹窗，预约直播，开启通知提醒
          ],
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
        },
      ],
    },
    {
      key: 18,
      name: '讨论，关闭投票',
      desc: '260817,clickable=false',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 1,
          forcedTime: 3000,
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
          anyMatches:
            'View > View > View > View > EditText[text="发布了投票"] + * + Image[text="图片"][clickable=false][visibleToUser=true]',
        },
      ],
    },
    {
      key: 19,
      name: '讨论，关闭投票2',
      desc: '260917，clickable=true',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 1,
          forcedTime: 3000,
          action: 'clickCenter',
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
          anyMatches: [
            'View > View > TextView[text="发布"] +n EditText[text="发布了投票"] + View[id="vote-edit"] + Image[text="图片"][clickable=true][visibleToUser=true]',
            'View > View > View > View > EditText[text="发布了投票"] + * + Image[text="图片"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 20,
      name: '讨论，取消勾选 同步到动态',
      desc: '260922，clickable=false',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          actionMaximum: 1,
          action: 'clickNode',
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
          anyMatches: [
            'WebView[text="讨论区"] >n View >  @TextView[clickable=false][visibleToUser=true] +  TextView[text="同步到动态"]',
            'View > @TextView[clickable=false][visibleToUser=true] + TextView[text="同步到动态"]',
          ],
        },
      ],
    },
    {
      key: 21,
      name: '讨论，取消勾选 同步到动态2',
      desc: '260922，clickable=true',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 1,
          forcedTime: 3000,
          action: 'clickCenter',
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
          anyMatches: [
            'WebView[text="讨论区"] >n View >  @TextView[clickable=true][visibleToUser=true] +  TextView[text="同步到动态"]',
            'View > Button[text="关闭"] +n TextView[text="同步到动态"][clickable=true][visibleToUser=true]',
            'View > View > TextView[text="发布"] +n TextView[text="同步到动态"][clickable=true][visibleToUser=true]',
            'View > @TextView[clickable=true][visibleToUser=true] + TextView[text="同步到动态"]',
          ],
        },
      ],
    },
    {
      key: 22,
      name: '去分享',
      desc: '260905',
      rules: [
        {
          anyMatches: [
            '[text="分享招财号文章"] +n * > [text="去分享"]',
            '[text="分享指定文章"] +n [text="去分享"]',
          ],
          action: 'clickCenter',
          matchDelay: 500, //处于匹配延迟matchDelay: 1000,改到500测试
          forcedTime: 3000,
          resetMatch: 'match',
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
        },
      ],
    },
    {
      key: 23,
      name: '弹窗，分享到，微信好友',
      desc: '261017，clickable=true',
      rules: [
        {
          resetMatch: 'match',
          matchDelay: 2000, //261230,1000
          forcedTime: 3000,
          actionCd: 6000,
          action: 'clickCenter',
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
          anyMatches: [
            'View > View[childCount=7] > Button + @Button[text="微信好友"][clickable=true][visibleToUser=true] + Button + Button + Button + Button + Button', //261120，弹窗，分享，微信好友
            //'View > View > Button[text="分享海报"] + Button[text="微信好友"][clickable=true][visibleToUser=true]',
            //'View > View > Button[text="微信好友"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 24,
      name: '抽奖领任务页面，我要抽奖1',
      desc: '261210，clickable=false',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickNode', //clickable=false，用clickNode
          forcedTime: 3000,
          actionCd: 2000,
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
          anyMatches: [
            'View > View[clickable=false] > TextView[text="登录后参与"][clickable=false][visibleToUser=true]', //261202，
            'WebView > View > View > View > View > TextView[clickable=false][visibleToUser=true][text="我要抽奖"]',
            'View > View > TextView[text^="我要" && text$="抽奖"][clickable=false][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 25,
      name: '恭喜中奖啦',
      desc: '260717,clickCenter不行',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
          anyMatches: [
            'View > View > View > @Button[clickable=true][visibleToUser=true] + TextView[text*="恭喜"] +n TextView[text="返回"]',
            'View > View > View > @Button[clickable=true][visibleToUser=true] + TextView[text^="恭喜"] +n TextView[text="立即查看"]',
            '@Button + [text*="恭喜"] +n [text="返回"]',
            '@Button + [text^="恭喜"] +n [text="立即查看"]',
            //'View > View > Button + TextView[text="恭喜您，中奖啦！"] + TextView[text="随机红包"] + TextView[text="可前往\\"卡券\\">\\"现金红包\\"查看"] + TextView[text="炫耀一下"] + TextView[text="立即查看"]',//261105，弹窗，随机红包
          ],
        },
      ],
    },
    {
      key: 26,
      name: '奖品已抢光，返回',
      desc: '261214，添加 直播预约完成',
      rules: [
        {
          //order: -1,
          action: 'back',
          resetMatch: 'match',
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
          excludeMatches: [
            'View > Button[text="加自选"][visibleToUser=true]', //261207，排除 还有 添加自选  任务
            'View > Button[text="去添加"][visibleToUser=true]', //261207，排除 还有 添加自选  任务
            'View > Button[text="去加自选"][visibleToUser=true]', //261207，排除 还有 添加自选  任务
          ],
          anyMatches: [
            'View > View > TextView[text="奖品已抢光"][visibleToUser=true]',
            '[text="奖品已抢光"]',
            'View[id="live_containerDiv"] > TextView[text="邀请好友一起看"] + TextView[text="已预约"][clickable=true][visibleToUser=true]', //261214，直播预约完成
          ],
        },
      ],
    },
    {
      key: 27,
      name: '各种券，立即使用',
      desc: '261215，添加朝朝宝确认转入',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          //处于匹配延迟，matchDelay: 500,
          forcedTime: 3000,
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
          excludeMatches: [
            'WebView[text="券详情"] > View > View > View > View > TextView[text*="元商城券"][visibleToUser=true]', //261215，排除 商城券
            'WebView[text="券详情"] > View > View > View > View > TextView[text*="元饭票立减券"][visibleToUser=true]', //261215，排除 饭票
            'WebView[text="券详情"] > View > View > View > View > TextView[text*="元支付返现券"][visibleToUser=true]', //261118，排除 支付返现券
            'WebView[text="券详情"] > View > View > View > View > TextView[text*="携程支付返现券"][visibleToUser=true]', //261118，排除 携程支付返现券
          ],
          anyMatches: [
            'TextView[text$="基金体验金"] < View +(1,3) View[id="useBtn"] > Button[text="立即使用"][clickable=true]',
            'WebView[text="券详情"] > View > View > View > View > Button[text="立即使用"][clickable=true][visibleToUser=true]',
            'View > View > TextView[text="转入产品确认"] +n View > Button[text="确认转入"][clickable=true][visibleToUser=true]', //朝朝宝确认转入
            'Dialog > @Button[text="确认"][clickable=true][visibleToUser=true] - View > View > EditText[text.length>0] ', //协议声明后，确认
            'Dialog > View > @Button[text="一键输入"][clickable=true][visibleToUser=true] - View > EditText[text.length=0]', ////朝朝宝一键录入
            'View > View > TextView[text="确定"] - @TextView[text="一键输入"][clickable=true][visibleToUser=true] - View > EditText[text.length=0]', //他行转入
          ],
        },
      ],
    },
    {
      key: 28,
      name: '收益奖励发放方式，我已阅读',
      desc: '260830，		  excludeMatches:TextView[text="请输入取款密码"] < View +n View > Button[text="确定"][clickable=true][visibleToUser=true]',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          excludeMatches:
            'TextView[text="请输入取款密码"] < View +n View > Button[text="确定"][clickable=true][visibleToUser=true]',
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
          anyMatches: [
            'WebView[text="收益奖励发放方式"] > View > View > @TextView[clickable=false] + TextView[text^="已阅读并同意"] + View + Button[text="提交"][clickable=true][visibleToUser=true]',
            '[text="recommend.f43217f6"] < View + [text="我已阅读"]',
            '[text="收益奖励发放方式"] >n [text="我已阅读"]',
          ],
        },
      ],
    },
    {
      key: 29,
      name: '基金收益到银行卡',
      desc: '260627',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          preKeys: [28],
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
          anyMatches: [
            'WebView[text="收益奖励发放方式"] > View > View > TextView + TextView[text="发放到银行卡"][clickable=false]',
            '[text$="可点击"] + [text="发放到银行卡"]',
          ],
        },
      ],
    },
    {
      key: 30,
      name: '收益奖励将免费发放到您这张银行卡，提交',
      desc: '260916，[text="提交"]) || 容易和输入密码冲突',
      rules: [
        {
          preKeys: [29],
          action: 'clickCenter',
          resetMatch: 'match',
          excludeMatches:
            'TextView[text="请输入取款密码"] < View +n View > Button[text="确定" || text="确认"][clickable=true][visibleToUser=true]',
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
          anyMatches:
            'TextView[text="收益奖励将免费发放到您这张银行卡："] < View <2 WebView[text="收益奖励发放方式"] > View > View > [text="提交"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 31,
      name: '红包一键提现',
      desc: '260912，一键提现，确认提现到账户',
      rules: [
        {
          resetMatch: 'match',
          //处于匹配延迟，matchDelay: 1000,关闭测试
          forcedTime: 3000,
          action: 'clickCenter',
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
          anyMatches: [
            'WebView > View > View > TextView[text="待提现红包"] + Button[text="一键提现"][clickable=true][visibleToUser=true]',
            '[text="确认提现到账户"]',
            '[text="待提现红包"] + [text="一键提现"]',
          ],
        },
      ],
    },
    {
      key: 32,
      name: '一键提现，最多15个红包，确认',
      desc: '260706，clickable=true',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          forcedTime: 3000,
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
          anyMatches:
            'TextView[text*="提现15个红包"] < View + View > Button[clickable=true][visibleToUser=true][text="确认"]',
        },
      ],
    },
    {
      key: 33,
      name: '管理定制计划',
      desc: '260804',
      rules: [
        {
          action: 'clickCenter',
          resetMatch: 'match',
          actionMaximum: 1,
          excludeMatches:
            'View > Button[text="修改"] + Button[text="暂停"] + Button[visibleToUser=true][text="终止"]',
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
          anyMatches: [
            'WebView[text="定投详情"] > View > View > Button[clickable=true][visibleToUser=true][text="管理"]',
            'Button[text="管理"]',
          ],
        },
      ],
    },
    {
      key: 34,
      name: '删除定制计划',
      desc: '261022，添加  关闭计划 ',
      rules: [
        {
          action: 'clickCenter',
          resetMatch: 'match',
          actionMaximum: 1,
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
          anyMatches: [
            'View > Button[text="修改"] + Button[text="暂停"] + Button[clickable=true][visibleToUser=true][text="终止"]',
            'TextView[text="修改计划"] < View + @View[clickable=true][visibleToUser=true] > TextView[text="关闭计划"]',
          ],
        },
      ],
    },
    {
      key: 35,
      name: '确定不再关注',
      desc: '260804，添加 终止定投计划确定',
      rules: [
        {
          anyMatches: [
            '[text="确定不再关注？"] < * + [text="取消"] + [text="确定"]',
            '[text="确定终止该定投计划吗？"] +n * > [text="确定"]',
          ],
          resetMatch: 'match',
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
        },
      ],
    },
    {
      key: 36,
      name: '超风险及高风险产品定投确认，确认继续定投',
      desc: '260602',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
          anyMatches: [
            'Dialog > @Button[clickable=true][visibleToUser=true][text="确认继续定投"] - TextView - View > View[text="超风险及高风险产品定投确认"]',
            '[text$="定投确认"] < * +n [text="确认继续定投"]',
          ],
        },
      ],
    },
    {
      key: 37,
      name: '定投，阅读并确认以下文件，确认',
      desc: '261013，增加风险确认',
      rules: [
        {
          action: 'clickCenter',
          resetMatch: 'match',
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
          anyMatches: [
            '[text="请阅读并确认以下文件"] < View +n View > Button[text="已阅读并确认"][clickable=true][visibleToUser=true]',
            '[text="请阅读并确认以下文件"] < * +n * > [text="已阅读并确认"]',
          ],
        },
      ],
    },
    {
      key: 38,
      name: '风险提示，同意',
      desc: '261001',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          action: 'clickCenter',
          activityIds:
            '.app.h5container.webviewcontainer.PBWebContainerActivity',
          matches:
            'CheckBox[checked=false] < @View[clickable=true][visibleToUser=true] + TextView[text^="同意风险提示"]',
        },
      ],
    },
    {
      key: 39,
      name: '弹窗，X掉',
      desc: '261215，动态text',
      rules: [
        {
          resetMatch: 'match',
          anyMatches: [
            'Dialog > View > @Button[text="我知道了"][clickable=true][visibleToUser=true] + Button[text="去使用"]', //261215，弹窗，领取成功，X掉
            'View > View > Image + TextView + Button[text="关闭推荐"][clickable=true][visibleToUser=true]', //261215，朝朝宝推荐
            '[text$="秒后关闭"] +n @TextView + [text="广告"]',
            '[vid="alertTitle"] +n * > [vid="buttonNegative"][text="拒绝"]',
            '[text="1762179375715243693"] + Image',
          ],
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
        },
      ],
    },
    {
      key: 40,
      name: '弹窗，指数投资投资，浏览并集卡',
      desc: '261106，添加 完成，预约成功，开心收下',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 500,
          action: 'clickCenter',
          activityIds:
            '.app.h5container.webviewcontainer.PBWebContainerActivity',
          anyMatches: [
            'Dialog > View > View > TextView[text="浏览并集卡"][clickable=true][visibleToUser=true]',
            'Dialog >n View > TextView[text="开心收下" || text="浏览并集卡"][clickable=true][visibleToUser=true]',
            'View > View > TextView[text="预约成功"] +n Button[text="好的"][clickable=true][visibleToUser=true]',
            'View > View > Button[id="btnFinish"][text="完成"][clickable=true][visibleToUser=true]',
            'View > View > Button[text="完成"][clickable=true][visibleToUser=true]', //261106，完成
          ],
        },
      ],
    },

    {
      key: 41,
      name: '我的自选 ，全选',
      desc: '261130',
      rules: [
        {
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
          actionMaximum: 1,
          resetMatch: 'match',
          excludeMatches: [
            'Dialog > View > TextView[text="同步解除您的自选自建分组"][clickable=true][visibleToUser=true]', //261130，排除，弹窗
          ],
          anyMatches: [
            'View > View > @TextView[text=""][clickable=true][visibleToUser=true] + TextView[text="全选"] + View > Button[text="删除 "]', //261130，全选
            //'@*[clickable=true][checked=false] + [text="全选"]',
            //'@*[clickable=false][checked=false] + [text="全选"]',
          ],
        },
      ],
    },
    {
      key: 42,
      name: '我的自选，全选 删除',
      desc: '261130',
      rules: [
        {
          resetMatch: 'match',
          preKeys: [41],
          actionMaximum: 1,
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
          excludeMatches: [
            'Dialog > View > TextView[text="同步解除您的自选自建分组"][clickable=true][visibleToUser=true]', //261130，排除，弹窗
          ],
          anyMatches: [
            'View > View > TextView[text=""][clickable=true][visibleToUser=true] + TextView[text="全选"] + View > Button[text^="删除(" && text$=") "][clickable=true][visibleToUser=true]', //261130，全选后删除
            //'[text="全选"] + * > [text^="删除(" && text$=") "]',
          ],
        },
      ],
    },
    {
      key: 43,
      name: '我的自选，全选 删除，勾选同步解除分组',
      desc: '260424',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 1,
          preKeys: [42],
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
          anyMatches: [
            'Dialog > View > TextView[text="同步解除您的自选自建分组"][clickable=true][visibleToUser=true]', //261130，勾选 同步解除您的自选自建分组
            //'[text="同步解除您的自选自建分组"]',
          ],
        },
      ],
    },
    {
      key: 44,
      name: '我的自选，全选 删除，勾选同步解除分组，确认',
      desc: '261130',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 1,
          preKeys: [43],
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
          anyMatches: [
            'Dialog > View > Button[text="取消"] + Button[text="确定"][clickable=true][visibleToUser=true]', //261130，勾选后，确定
            //'[text="同步解除您的自选自建分组"] <n * + * > [text="确定"]',
          ],
        },
      ],
    },
    {
      key: 45,
      name: '月月领挑自己想要的奖品,准点，选择奖品',
      desc: '260118',
      rules: [
        {
          anyMatches:
            '[text="活动奖品"] + [text*="可领取以下奖品中的1件"] +n * [text="选择奖品"]',
          actionCd: 100,
          actionMaximum: 1,
          resetMatch: 'match',
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
        },
      ],
    },
    {
      key: 46,
      name: '月月领挑自己想要的奖品,选择奖品弹窗',
      desc: '260118',
      rules: [
        {
          preKeys: [45],
          anyMatches:
            '[text="请选择奖品"] + [text="您本次可以选择1件奖品"] + [text="已选0/1"] + * [text*="26.8元消费返现券"]',
          actionMaximum: 1,
          resetMatch: 'match',
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
        },
      ],
    },
    {
      key: 47,
      name: '月月领挑自己想要的奖品，选择弹窗弹窗，确认领取',
      desc: '260118',
      rules: [
        {
          preKeys: [46],
          anyMatches:
            '[text="请选择奖品"] + [text^="您本次可以选择1件奖品"] + [text="已选1/1"] +n [text="确认领取"][focusable=true]',
          resetMatch: 'match',
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
        },
      ],
    },
    {
      key: 48,
      name: '月月领挑自己想要的奖品，误触弹窗',
      desc: '260118，D',
      rules: [
        {
          anyMatches:
            '[id="design_prd_popup_mask"] [text*="元消费返现券（单笔满"] + TextView',
          resetMatch: 'match',
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
        },
      ],
    },
    {
      key: 49,
      name: '周三5折必胜客',
      desc: 'D',
      rules: [
        {
          anyMatches:
            '[text="（周三5折）必胜客50元代金券"] +n * > [text*="立即抢购"][clickable=true][visibleToUser=true]',
          forcedTime: 3000,
          resetMatch: 'match',
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
        },
      ],
    },
    {
      key: 50,
      name: '周三5折喜茶',
      desc: 'D',
      rules: [
        {
          anyMatches:
            '[text="（周三5折）喜茶20元代金券"] +n * > [text*="立即抢购"][clickable=true][visibleToUser=true]',
          forcedTime: 3000,
          resetMatch: 'match',
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
        },
      ],
    },
    {
      key: 51,
      name: '周三5折肯德基',
      desc: 'D',
      rules: [
        {
          anyMatches:
            '[text="（周三5折）肯德基20元代金券"] +n * > [text*="立即抢购"][clickable=true][visibleToUser=true]',
          forcedTime: 3000,
          resetMatch: 'match',
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
        },
      ],
    },
    {
      key: 52,
      name: '周三5折哈根达斯',
      desc: 'D',
      rules: [
        {
          forcedTime: 3000,
          anyMatches:
            '[text="（周三5折）哈根达斯50元代金券"] +n * > [text*="立即抢购"][clickable=true][visibleToUser=true]',
          resetMatch: 'match',
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
        },
      ],
    },
    {
      key: 53,
      name: '周三5折列表必胜客',
      desc: 'D',
      rules: [
        {
          forcedTime: 3000,
          anyMatches:
            '[text="（周三5折）必胜客50元代金券"] +6 [text*="立即抢购"][clickable=true][visibleToUser=true]',
          resetMatch: 'match',
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
        },
      ],
    },
    {
      key: 54,
      name: '周三5折列表喜茶',
      desc: 'D',
      rules: [
        {
          anyMatches:
            '[text="（周三5折）喜茶20元代金券"] +6 [text*="立即抢购"][clickable=true][visibleToUser=true]',
          forcedTime: 3000,
          resetMatch: 'match',
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
        },
      ],
    },
    {
      key: 55,
      name: '周三5折列表肯德基',
      desc: 'D',
      rules: [
        {
          forcedTime: 3000,
          anyMatches:
            '[text="（周三5折）肯德基20元代金券"] +6 [text*="立即抢购"][clickable=true][visibleToUser=true]',
          resetMatch: 'match',
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
        },
      ],
    },
    {
      key: 56,
      name: '周三5折列表哈根达斯',
      desc: 'D',
      rules: [
        {
          forcedTime: 3000,
          anyMatches:
            '[text="（周三5折）哈根达斯50元代金券"] +6 [text*="立即抢购"][clickable=true][visibleToUser=true]',
          resetMatch: 'match',
          activityIds:
            'cmb.pb.app.h5container.webviewcontainer.PBWebContainerActivity',
        },
      ],
    },
    {
      key: 57,
      name: '指数信号红包，去领取',
      desc: '261202',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          actionCd: 3000,
          action: 'clickCenter',
          activityIds:
            '.app.h5container.webviewcontainer.PBWebContainerActivity',
          anyMatches: [
            'TextView[text^="可领红包"] - TextView[text^="盘中涨跌已超2%"] < View + View > TextView[text=""][clickable=true][visibleToUser=true]', //261202，下方弹窗，盘中涨跌已超2%，去看看，改通用
            'TextView[text="可领红包"] - TextView[text="盘中涨跌已超2%"] < View + View > TextView[text=""][clickable=true][visibleToUser=true]', //261202，下方弹窗，盘中涨跌已超2%，去看看
            'TextView[text="可领红包 "] - TextView[text="盘中涨跌已超2%"] < View + View > TextView[text=""][clickable=true][visibleToUser=true]', //261111，指数信号红包，去领取',
          ],
        },
      ],
    },
    {
      key: 58,
      name: '港股行情宝，参与领取',
      desc: '261119',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          actionCd: 3000,
          action: 'clickCenter',
          activityIds:
            '.app.h5container.webviewcontainer.PBWebContainerActivity',
          excludeMatches: [
            'Dialog > View > TextView[text$="盘中涨跌超2%"] + View > TextView[text=""][clickable=true][visibleToUser=true]', //261119，排除 弹窗
          ],
          anyMatches: [
            'View > View > TextView[text="当日港股医药盘中涨跌超2%领红包"] + TextView[text="参与领取"][clickable=true][visibleToUser=true]', //261111，港股行情宝，参与领取',
            'View > View > TextView[text^="当日" && text$="盘中涨跌超2%领红包"] + TextView[text="参与领取"][clickable=true][visibleToUser=true]', //261119，港股行情宝，参与领取，改通用
          ],
        },
      ],
    },
    {
      key: 59,
      name: '弹窗，港股行情宝，去参与',
      desc: '',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          actionCd: 3000,
          action: 'clickCenter',
          activityIds:
            '.app.h5container.webviewcontainer.PBWebContainerActivity',
          anyMatches: [
            'Dialog > View > TextView[text="港股医药盘中涨跌超2%"] + View > TextView[text=""][clickable=true][visibleToUser=true]', //261111，弹窗，港股行情宝，去参与',
            'Dialog > View > TextView[text$="盘中涨跌超2%"] + View > TextView[text=""][clickable=true][visibleToUser=true]', //261119，弹窗，港股行情宝，去参与，改通用
          ],
        },
      ],
    },
    {
      key: 60,
      name: '超额PK赢红包，去看看',
      desc: '26111',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          actionCd: 3000,
          action: 'clickCenter',
          activityIds:
            '.app.h5container.webviewcontainer.PBWebContainerActivity',
          matches:
            'View > View > TextView[text="超额PK赢红包"] + TextView + View + Button[text="去看看"][clickable=true][visibleToUser=true]', //261111，
        },
      ],
    },
    {
      key: 61,
      name: 'KFC卡券，申请获取信息，勾选 同意',
      desc: '261125，添加必胜客购券',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          actionCd: 3000,
          action: 'clickCenter',
          activityIds:
            '.app.h5container.webviewcontainer.PBWebContainerActivity',
          anyMatches: [
            'View > TextView[text="肯德基购券"] +3 @Button[text="协议勾选框"][clickable=true][visibleToUser=true] + View[id="protocol"]',
            'View > TextView[text="必胜客购券"] +3 @Button[text="协议勾选框"][clickable=true][visibleToUser=true] + View[id="protocol"]', //261125，必胜客购券
            'View > TextView[text$="购券"] +3 @Button[text="协议勾选框"][clickable=true][visibleToUser=true] + View[id="protocol"]', //261125，改通用
            'View > TextView[text="肯德基购券"] +n @Button[text="协议勾选框"][clickable=true][visibleToUser=true] + View[id="protocol"]',
            'View > TextView[text="必胜客购券"] +n @Button[text="协议勾选框"][clickable=true][visibleToUser=true] + View[id="protocol"]',
          ],
        },
      ],
    },
    {
      key: 62,
      name: 'KFC卡券，申请获取信息，勾选同意，同意',
      desc: '261111',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          preKeys: [61],
          action: 'clickCenter',
          activityIds:
            '.app.h5container.webviewcontainer.PBWebContainerActivity',
          anyMatches: [
            'Button[text="已选定，协议勾选框"][clickable=true][visibleToUser=true] <5 View +2 View > Button[text="拒绝"] + Button[text="同意"][clickable=true][visibleToUser=true]',
            'Button[text="已选定，协议勾选框"][clickable=true][visibleToUser=true] <n View +n View > Button[text="拒绝"] + Button[text="同意"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 63,
      name: '开启消息通知',
      desc: '261127,增加IDS',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          matchDelay: 1000,
          forcedTime: 3000,
          anyMatches: [
            'FrameLayout > ViewGroup > RelativeLayout > TextView[vid="title"][text="开启消息通知"] + ImageView[vid="close_btn"][clickable=true][visibleToUser=true]',
            'TextView[text="您已开启消息免打扰，若需正常接收预约通知，请关闭免打扰设置。"] <<n ScrollView + View + LinearLayout > TextView[text="关闭"] + TextView[text="开启"][vid="buttonPositive"][clickable=true][visibleToUser=true]', //261127，弹窗，直播间预约，开启通知，开启
          ],
          activityIds: [
            'cmb.pb.app.mainframe.container.PBMainActivity',
            'com.cmb.zh.ui.mbank.im.activitys.messagecenter.MessageCenterActivity',
          ],
        },
      ],
    },
    {
      key: 64,
      name: '资讯分享任务，微信好友',
      desc: '260706，clickable=false',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 1,
          forcedTime: 3000,
          action: 'click',
          activityIds: 'com.pb.livestream.NewLiveStreamListActivity',
          anyMatches:
            'View > TextView[text="微信好友"][clickable=false][visibleToUser=true]',
        },
      ],
    },
    {
      key: 65,
      name: '弹窗，月月领好好，继续做任务 或 X掉',
      desc: '260917',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          actionCd: 800,
          activityIds: 'com.pb.tpstore.PBAppletWebViewActivity',
          anyMatches: [
            'View > View > Button[text="关闭"][clickable=true][visibleToUser=true] -n TextView[text^="+" && text$="00"] +n View > Button[text="继续做任务"][clickable=true][visibleToUser=true]',
            'View > View > Button[text="关闭"][clickable=true][visibleToUser=true] - @Button[text="继续做任务"][clickable=true][visibleToUser=true] -n TextView[text^="+" && text$="00"]',
          ],
        },
      ],
    },

    {
      key: 66,
      name: '弹窗，荆楚葵花园，协议勾选框',
      desc: '261031，限1',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 1,
          forcedTime: 3000,
          action: 'clickNode',
          activityIds: 'com.pb.tpstore.PBAppletWebViewActivity',
          matches:
            'View > TextView[text="荆楚葵花园"] +n Button[text="已选定，协议勾选框"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 67,
      name: '弹窗，荆楚葵花园，协议勾选框后，同意',
      desc: '261031',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 6000,
          action: 'click',
          preKeys: [60],
          activityIds: 'com.pb.tpstore.PBAppletWebViewActivity',
          matches:
            '@Button[text="同意"][clickable=true][visibleToUser=true] - Button[text="拒绝"] < View -2 View > TextView[text="荆楚葵花园"] +n Button[text="已选定，协议勾选框"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 68,
      name: '弹窗，荆楚葵花园，领取成功，X掉',
      desc: '261130',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          action: 'click',
          activityIds: 'com.pb.tpstore.PBAppletWebViewActivity',
          anyMatches: [
            'TextView[text="去使用"] <<n View + View > View > TextView[text=""][clickable=false][visibleToUser=true]', //261130，弹窗，兑换完成，去使用，X掉
            'TextView[text^="+" && text$="葵花籽"] <<n View + View + @View[clickable=false][visibleToUser=true] > View > TextView[text.length=0][clickable=false][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 69,
      name: '弹窗，朝朝宝活动，抽奖，X掉',
      desc: '261128',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          actionCd: 2000,
          action: 'clickCenter',
          activityIds: 'com.pb.tpstore.PBAppletWebViewActivity',
          anyMatches: [
            'Dialog[text="朝朝宝送您 体验金"] > Button[text="关闭中奖弹窗"][clickable=true][visibleToUser=true]', //261128，弹窗，朝朝宝活动，X掉
            'Dialog[text="朝朝宝送您 现金红包"] > Button[text="关闭中奖弹窗"][clickable=true][visibleToUser=true]', //261128，弹窗，朝朝宝活动，X掉
          ],
        },
      ],
    },
    {
      key: 70,
      name: '朝朝宝活动，去签到',
      desc: '261130',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          actionCd: 3000,
          action: 'clickCenter',
          excludeMatches: ['Dialog[text^="朝朝宝送您"]'],
          activityIds: 'com.pb.tpstore.PBAppletWebViewActivity',
          matches:
            'View[text="签到与任务"] > View > Button[text="去签到"][clickable=true][visibleToUser=true]', //261130，朝朝宝活动，去签到
          //'View > View > Image[text="浏览活钱专区"] + View + Button[text="去领好礼"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 71,
      name: '朝朝宝活动，去领好礼',
      desc: '261128',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          actionCd: 3000,
          action: 'clickCenter',
          excludeMatches: ['Dialog[text^="朝朝宝送您"]'],
          activityIds: 'com.pb.tpstore.PBAppletWebViewActivity',
          matches:
            'View > View > Image[text="浏览活钱专区"] + View + Button[text="去领好礼"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 72,
      name: '弹窗，恭喜获得，开心收下 或 关闭',
      desc: '261215',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          activityIds: 'com.pb.tpstore.PBAppletWebViewActivity',
          anyMatches: [
            'View > View > Button[text="去开启"] + Button[text="关闭"][clickable=true][visibleToUser=true]', //261215，弹窗，恭喜获得，解锁礼盒
            'View > View > TextView[text="注：奖品将于2小时内发至“我的-卡券”"] + @Button[text="开心收下"][clickable=true][visibleToUser=true] + Button[text="关闭"]', //261215，弹窗，恭喜获得，开心收下，关闭
          ],
        },
      ],
    },
    {
      key: 73,
      name: '弹窗，朝朝宝体验金，X掉',
      desc: '261216',
      rules: [
        {
          resetMatch: 'match',
          activityIds: '.app.search.PBSearchWebActivity',
          anyMatches: [
            'Dialog > Button[text="关闭中奖弹窗"][clickable=true][visibleToUser=true]', //261216，弹窗，朝朝宝体验金，X掉
          ],
        },
      ],
    },
    {
      key: 74,
      name: '弹窗，确认消耗1葵花籽参与抽奖？，立即抽奖',
      desc: '261227',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.pb.tpstore.PBAppletWebViewActivity',
          matches:
            'TextView[text="确认消耗1葵花籽参与抽奖？"] <<n View - View >n @View[clickable=true][visibleToUser=true] > TextView[text="立即抽奖"]',
        },
      ],
    },
  ],
});
