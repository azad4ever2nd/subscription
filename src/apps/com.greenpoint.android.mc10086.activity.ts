import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.greenpoint.android.mc10086.activity',
  name: '中国移动',
  groups: [
    {
      key: 1,
      name: '开启推送通知',
      desc: '260831，fastQuery=true,clickable=true',
      rules: [
        {
          resetMatch: 'app',
          fastQuery: true,
          forcedTime: 3000,
          anyMatches: ['@[vid="iv_top_close"] + [vid="rl_top_bg"]'],
          activityIds: ['com.mc10086.cmcc.view.tabs.AppTabFragment'],
        },
      ],
    },
    {
      key: 2,
      name: '更新',
      desc: '260807',
      rules: [
        {
          fastQuery: true,
          matchDelay: 1000,
          forcedTime: 3000,
          resetMatch: 'match',
          activityIds: 'com.mc10086.cmcc.view.tabs.AppTabFragment',
          anyMatches: [
            'LinearLayout > @Button[vid="dialog_btn1"][clickable=true][text="暂不更新"] + Button[vid="dialog_btn2"][visibleToUser=true][text="立即体验"]',
            '@[text="暂不更新"] + [text="立即体验"]',
          ],
        },
      ],
    },
    {
      key: 3,
      name: '弹窗',
      desc: '261211，fastQuery=true,clickable=true，添加 周三活动',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          matchDelay: 1000,
          fastQuery: true,
          forcedTime: 3000,
          anyMatches: [
            'LinearLayout > RelativeLayout + ImageView[vid="close_btn"][desc="关闭"][clickable=true][visibleToUser=true]', //261211，弹窗，网龄福利
            'ViewGroup > @ImageView[vid="iv_close"][clickable=true][visibleToUser=true] +3 TextView[vid="dialog_btn2"]',
            'LinearLayout > @ImageView[vid="close_btn"][desc="关闭"][clickable=true][visibleToUser=true] - RelativeLayout > ImageView[vid="ad_image"][desc="广告bak"]',
            'ImageView[vid="ad_image"][desc="广告"] <n RelativeLayout + ImageView[vid="close_btn"][desc="关闭"][clickable=true][visibleToUser=true]',
            'ViewGroup[vid="cl_pop"] > ImageView[vid="img_close"][clickable=true][visibleToUser=true]',
          ],
          activityIds: ['com.mc10086.cmcc.view.tabs.AppTabFragment'],
        },
      ],
    },
    {
      key: 4,
      name: '周三活动，弹窗',
      desc: 'D,260621',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          forcedTime: 3000,
          activityIds: 'com.mc10086.cmcc.view.tabs.AppTabFragment',
          anyMatches:
            'ImageView[vid="ad_image"][desc="广告"] < RelativeLayout + ImageView[vid="close_btn"][desc="关闭"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 5,
      name: '签到有礼',
      desc: 'D,260830',
      rules: [
        {
          resetMatch: 'app',
          actionMaximum: 1,
          fastQuery: true,
          activityIds: 'com.mc10086.cmcc.view.tabs.AppTabFragment',
          anyMatches:
            'ViewGroup > TextView[text="签到有礼"][clickable=false][visibleToUser=true]',
        },
      ],
    },
    {
      key: 6,
      name: '弹窗，浏览器打开',
      desc: '261222',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          forcedTime: 3000,
          activityIds: 'com.cmccit.webview.ac.CommonHtml5Activity',
          anyMatches: [
            'Image[text="mgrupload.d920b658d45a452b91a451b6f770ca1920260715"] - Image[text="b7d049161c54463e9b531bc4f5a8606d20261116"] <<n LinearLayout + RelativeLayout Button[vid="title_close_btn"][desc="关闭"]', //261222，话费券抢完，X掉
            'RelativeLayout > Button[text="浏览器打开"][vid="dialog_btn2"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 7,
      name: '弹窗，签到有礼，X掉',
      desc: '260830',
      rules: [
        {
          resetMatch: 'match',
          anyMatches: ['[text="恭喜您获得"] +3 [text="开心收下"] + TextView'],
          activityIds: ['com.cmccit.webview.ac.CommonHtml5Activity'],
        },
      ],
    },
    {
      key: 8,
      name: '占位8，获取验证码',
      desc: 'D，',
      rules: [
        {
          actionMaximum: 1,
          resetMatch: 'activity',
          anyMatches: ['[desc="获取验证码"]'],
          activityIds: ['com.cmccit.webview.ac.CommonHtml5Activity'],
        },
      ],
    },
    {
      key: 9,
      name: '兑换成功',
      desc: '261021，添加兑换中，签到成功领奖',
      rules: [
        {
          resetMatch: 'match',
          anyMatches: [
            'View[id="sueecss_dlalog"] > View > View > Image[clickable=true][visibleToUser=true]',
            '[text="兑换成功"] + Image',
            '[text="兑换中"] < * +n [text="我知道了"]',
            '@* +2 * > [text="恭喜获得"]',
          ],
          activityIds: ['com.cmccit.webview.ac.CommonHtml5Activity'],
        },
      ],
    },

    {
      key: 10,
      name: '签到奖励，X掉',
      desc: '260402',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.cmccit.webview.ac.CommonHtml5Activity',
          anyMatches:
            '[text="累计签到奖励"] +n [text="去使用"] + *[clickable=true]',
        },
      ],
    },
    {
      key: 11,
      name: '立即签到',
      desc: '261130，增加 排除场景',
      rules: [
        {
          actionMaximum: 1,
          resetMatch: 'app',
          excludeMatches: [
            'View > TextView[text="2元话费券"] + View + TextView[text="立即抢"][clickable=true][visibleToUser=true]', //排除抢券场景
            'View > TextView[text="立即抢"][clickable=true][visibleToUser=true]',
          ],
          anyMatches: [
            'TextView[text^="第" && text$="次"] <<n View + View > @TextView[text=""][clickable=true][visibleToUser=true] + TextView', //261130，新布局
            'TextView[text^="累签" && text$="次"] <<n View + View > TextView[index=0][clickable=true][visibleToUser=true]',
          ],
          activityIds: ['com.cmccit.webview.ac.CommonHtml5Activity'],
        },
      ],
    },
    {
      key: 12,
      name: '抢话费，12/31结束',
      desc: '261212',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          actionCd: 800,
          excludeMatches: [
            'View[childCount=1] > View[childCount=2]  > @TextView[text=""][clickable=true][visibleToUser=true] - View[childCount=1] > TextView[text=""][clickable=true][visibleToUser=true]', //261211，弹窗，很遗憾，没有中奖，知道了，X掉，无ID无文字
            'View > View[childCount=2] > @TextView[text=""][clickable=true][visibleToUser=true] - View[childCount=3] > Image[text="7b5ccc8b0da64da0bc8b886937e2b969"]', //261211，弹窗，恭喜您获得奖励，X掉
            'View > View[childCount=2] > @TextView[text=""][clickable=true][visibleToUser=true] - View[childCount=1] > TextView[text=""][clickable=true][visibleToUser=true]', //261212，弹窗，网络开小差了，等会再试吧，刷新重试，X掉，无ID无文字，
          ],
          activityIds: 'com.cmccit.webview.ac.CommonHtml5Activity',
          anyMatches: [
            'View > @View[clickable=true][visibleToUser=true][childCount=2] > Image[text="b7d049161c54463e9b531bc4f5a8606d20261116"] + Image[text="407e285ed39c4423a167f7d7a18c507820250618"]', //261212，121话费兑换券
            'View > @View[clickable=true][visibleToUser=true][childCount=2] > Image[text="03a9e258e217489aa483b36935cd0aa420261116"] + Image[text="407e285ed39c4423a167f7d7a18c507820250618"]', //261212，121话费加赠券

            //
            //-------------
            //话费兑换券，开始抢的ID
            //Image[text="b7d049161c54463e9b531bc4f5a8606d20261116"] + Image[text="407e285ed39c4423a167f7d7a18c507820250618"]
            //话费兑换券 抢光了后的ID
            //Image[text="b7d049161c54463e9b531bc4f5a8606d20261116"] + Image[text="mgrupload.d920b658d45a452b91a451b6f770ca1920260715"]
            //话费兑换券 未开始的ID
            //Image[text="b7d049161c54463e9b531bc4f5a8606d20261116"] + Image[text="084059fe33a246498a4a157c892a760b20250618"]
            //-------------
            //话费加赠券，开始抢的ID
            //View > @View[clickable=true][visibleToUser=true][childCount=2] > Image[text="03a9e258e217489aa483b36935cd0aa420261116"] + Image[text="407e285ed39c4423a167f7d7a18c507820250618"]
            //话费加赠券，未开始的ID
            //View > @View[clickable=true][visibleToUser=true][childCount=2] > Image[text="03a9e258e217489aa483b36935cd0aa420261116"] + Image[]
            //话费加赠券，抢光了后的ID
            //View > @View[clickable=true][visibleToUser=true][childCount=2] > Image[text="03a9e258e217489aa483b36935cd0aa420261116"] + Image[text="mgrupload.d920b658d45a452b91a451b6f770ca1920260715"]
            //
            //-------------
            //5GB 流量，还有
            //View > @View[clickable=true][visibleToUser=true][childCount=2] > Image[text="77349e53d5b1420eab7d9194cffd5bc920261116"] + Image[text="407e285ed39c4423a167f7d7a18c507820250618"]
            //5G 流量，抢到了，去使用
            //View > @View[id="iuHiWgCRQooT-BCL5Nie0"][clickable=true][visibleToUser=true][childCount=2] > Image[text="77349e53d5b1420eab7d9194cffd5bc920261116"] + Image[text="d0e0b808af524e99bbcb1f4a312ed7bc20250618"]

            //-------------
            //原有
            //'View > @View[clickable=true][visibleToUser=true] > Image[text="mgrupload.b73a69f81dff4d188a65b8f87bc993e220260806"] + Image[text="407e285ed39c4423a167f7d7a18c507820250618"]',
          ],
        },
      ],
    },
    {
      key: 13,
      name: '弹窗，未中奖，知道了或X掉',
      desc: '261212，添加 刷新重试',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 800,
          forcedTime: 3000,
          activityIds: 'com.cmccit.webview.ac.CommonHtml5Activity',
          anyMatches: [
            'View > @View[clickable=true][visibleToUser=true] > Image[text="dialog-delete"]', //261228，弹窗，年末热兑，X掉
            'View > View[childCount=2] > @TextView[text=""][clickable=true][visibleToUser=true] - View[childCount=3] > Image[text="7b5ccc8b0da64da0bc8b886937e2b969"]', //261211，弹窗，恭喜您获得奖励，X掉
            '[text^="您有" && text$="次刮卡机会"] <<n View + View > TextView[clickable=true][visibleToUser=true] - View > TextView[text=""][clickable=true][visibleToUser=true]',
            'View[id="Yr27cX0-SIYI5zV-8k2S"] > View > View > @TextView[text.length=0][clickable=true][visibleToUser=true] - View > TextView[text.length=0][clickable=true][visibleToUser=true]',
            'WebView > View > Dialog > View > Button[text="我知道了"] + Button[text="关闭弹窗"][clickable=true][visibleToUser=true]',
            'View[childCount=1] > View[childCount=2]  > @TextView[text=""][clickable=true][visibleToUser=true] - View[childCount=1] > TextView[text=""][clickable=true][visibleToUser=true]', //261211，弹窗，很遗憾，没有中奖，知道了，X掉，无ID无文字
            'View > View[childCount=2] > @TextView[text=""][clickable=true][visibleToUser=true] - View[childCount=1] > TextView[text=""][clickable=true][visibleToUser=true]', //261212，弹窗，网络开小差了，等会再试吧，刷新重试，X掉，无ID无文字，
          ],
        },
      ],
    },
    {
      key: 14,
      name: '弹窗，周三活动2，X掉，',
      desc: '260919 fastquery=false,clickable=false',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.cmccit.webview.ac.CommonHtml5Activity',
          matches:
            'Image[text="图片跳转"] < View - View > View > Image[text="1661757057966_336135"][clickable=false][visibleToUser=true]',
        },
      ],
    },
    {
      key: 15,
      name: '弹窗，周三充值日抽奖，开心收下 或 X掉',
      desc: '261021，无文字提示，有ID',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.cmccit.webview.ac.CommonHtml5Activity',
          anyMatches: [
            'Dialog > View > Image > @View[id="ani_btn"][clickable=true][visibleToUser=true] + View[id="ani_close"][clickable=true][visibleToUser=true]',
            'Dialog > View > Image > View[id="ani_btn"][clickable=true][visibleToUser=true] + View[id="ani_close"][clickable=true][visibleToUser=true]',
            'Image > @View[id="closeBtn"][clickable=true][visibleToUser=true] + View[id="acceptJoy"]',
          ],
        },
      ],
    },
    {
      key: 16,
      name: '签到有礼，2元话费券，立即抢',
      desc: '261026',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.cmccit.webview.ac.CommonHtml5Activity',
          matches:
            'View > TextView[text="2元话费券"] + View + TextView[text="立即抢"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 17,
      name: '跳转 移动云盘打卡',
      desc: '261111',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 2,
          actionCd: 3000,
          activityIds: 'com.cmccit.webview.ac.CommonHtml5Activity',
          matches:
            'View > @View[clickable=true][visibleToUser=true] > TextView[text="今日签到"][clickable=false][visibleToUser=true]', //261111，移动app跳转移动云盘打卡
        },
      ],
    },
    {
      key: 18,
      name: '点击打开 中国移动云盘',
      desc: '261112',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.cmccit.webview.ac.CommonHtml5Activity',
          matches:
            'WebView[text*="中国移动云盘"] > @TextView[text=""][clickable=true][visibleToUser=true] + View > Image[text="button_rt"]',
        },
      ],
    },
    {
      key: 19,
      name: '占位，已领完，返回',
      desc: '261221',
      rules: [
        {
          activityIds: 'com.cmccit.webview.ac.CommonHtml5Activity',
          action: 'back',
          matches:
            'View > View > Image[text="b7d049161c54463e9b531bc4f5a8606d20261116"] + Image[text="mgrupload.d920b658d45a452b91a451b6f770ca1920260715"]',
        },
      ],
    },
    {
      key: 20,
      name: '弹窗，签到成功，去使用，X掉',
      desc: '261202',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.cmccit.webview.ac.CommonHtml5Activity',
          anyMatches: [
            'Dialog > Button[text="开心收下"] + Button[text="关闭弹窗"][clickable=true][visibleToUser=true]', //261202，弹窗，7日打卡分百万，X掉
            'View > View > TextView[text="签到成功"] + TextView[text="恭喜您获得"] + TextView[text="去使用"] + TextView[text=""][clickable=true][visibleToUser=true]', //261113，弹窗，签到成功，流量券去使用，X掉
          ],
        },
      ],
    },
    {
      key: 21,
      name: '7日打卡分百万',
      desc: '261204',
      rules: [
        {
          resetMatch: 'app',
          actionMaximum: 1,
          actionCd: 15000,
          activityIds: 'com.cmccit.webview.ac.CommonHtml5Activity',
          matches:
            'View[text="七日打卡"] > @View[clickable=false][visibleToUser=true] > TextView[text="每个节点红包限解锁领取1次\\n节点红包发完即止，数量有限先到先得"]',
        },
      ],
    },
    {
      key: 22,
      name: '弹窗，未中奖，我知道了，X掉',
      desc: '261205，7日打卡分百万',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          activityIds: 'com.cmccit.webview.ac.CommonHtml5Activity',
          matches:
            'Dialog[text="很遗憾，您未中奖"] > View > Button[text="关闭弹窗"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 23,
      name: '弹窗，获取验证码，',
      desc: '270101',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          activityIds: 'com.cmccit.webview.ac.CommonHtml5Activity',
          anyMatches: [
            'View > TextView + EditText + TextView[text="获取验证码"][clickable=true][visibleToUser=true]', //270101，弹窗，获取验证码
            'View > View > TextView + EditText + TextView[text="获取验证码"][clickable=true][visibleToUser=true]', //261222，弹窗，获取验证码
            'View > View > TextView + EditText + Button[text="获取验证码"][clickable=true][visibleToUser=true]', //261208，弹窗，获取验证码
            'View > View > TextView[text="温馨提示"] + TextView + View > TextView[text="获取验证码"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 24,
      name: '弹窗，协议更新，已阅读并同意',
      desc: '261221',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'com.cmccit.loginmodule.ac.LoginActivity',
          matches:
            'ViewGroup > TextView[vid="content"] + Button[text="取消关闭"] + Button[text="已阅读并同意"][vid="btn_sure"][clickable=true][visibleToUser=true]',
        },
      ],
    },
  ],
});
