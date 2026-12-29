import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.chinamobile.mcloud',
  name: '中国移动云盘',
  groups: [
    {
      key: 1,
      name: '签到',
      desc: '261102',
      rules: [
        {
          actionMaximum: 3,
          resetMatch: 'match',
          matchDelay: 500,
          forcedTime: 3000,
          actionCd: 1300, //261122,延长
          excludeMatches: [
            'View > View > TextView + TextView[text="去转存"][clickable=true][visibleToUser=true]',
            'View > View > TextView + TextView[text="去上传"][clickable=true][visibleToUser=true]',
            'View > View > TextView + TextView[text="去体验"][visibleToUser=true]',
            'View > View > TextView[text="返回领奖"][clickable=true][visibleToUser=true]',
            'View > View > TextView[text="活动公告"] + View + Button[text="我知道了"][clickable=true][visibleToUser=true]',
            '[text="我知道了"] <n View + Image[text="+SOMf8vIwWVqABk0AAAAASUVORK5CYII="][clickable=false][visibleToUser=true]',
            '[text="立即前往"] <3 View + Image[text="+SOMf8vIwWVqABk0AAAAASUVORK5CYII="]',
            'Dialog > View > View > TextView[text="知道啦"] + Image[text="wMHmBwYPo98SAAAAABJRU5ErkJggg=="][visibleToUser=true]',
            //'Dialog > View > View > TextView[text="知道啦"] + Image[text="wMHmBwYPo98SAAAAABJRU5ErkJggg=="][clickable=true][visibleToUser=true]',
            'TextView[text*="转存成功"] < View + Image[text="+SOMf8vIwWVqABk0AAAAASUVORK5CYII="]',
            'TextView[text="订购结果"] < View + Image[text="+SOMf8vIwWVqABk0AAAAASUVORK5CYII="]',
            'View > View > @Image[text.length=0][clickable=true][visibleToUser=true] + TextView[text^="您已成功订购"] + Image[text.length=0]',
            'View > @Image[text="+SOMf8vIwWVqABk0AAAAASUVORK5CYII="][clickable=true][visibleToUser=true] - View > TextView[text="我知道了"]',
            'View > Image[text="+SOMf8vIwWVqABk0AAAAASUVORK5CYII=1"]',
            'TextView[text="移动云盘体验评价"] < View + Image[clickable=false][visibleToUser=true][text="wMHmBwYPo98SAAAAABJRU5ErkJggg=="]',
          ],
          activityIds:
            'com.chinamobile.mcloud.client.component.web.H5WebViewMainActivity',
          anyMatches: [
            'View > View > TextView[text="去领取"] -2 TextView[text="今日签到"][clickable=true][visibleToUser=true]',
            'View > View > TextView[text="去领取"] -2 TextView[text="今日签到"][clickable=false][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 2,
      name: '领奖',
      desc: '260615',
      rules: [
        {
          actionMaximum: 2,
          forcedTime: 2000,
          actionCd: 4000,
          resetMatch: 'match',
          activityIds:
            'com.chinamobile.mcloud.client.component.web.H5WebViewMainActivity',
          excludeMatches: [
            'View > View > TextView[text="活动公告"] + View + Button[text="我知道了"][clickable=true][visibleToUser=true]',
            '[text="我知道了"] <n View + Image[text="+SOMf8vIwWVqABk0AAAAASUVORK5CYII="][clickable=false][visibleToUser=true]',
            '[text="立即前往"] <3 View + Image[text="+SOMf8vIwWVqABk0AAAAASUVORK5CYII="]',
            'Dialog > View > View > TextView[text="知道啦"] + Image[text="wMHmBwYPo98SAAAAABJRU5ErkJggg=="][visibleToUser=true]',
            //'Dialog > View > View > TextView[text="知道啦"] + Image[text="wMHmBwYPo98SAAAAABJRU5ErkJggg=="][clickable=true][visibleToUser=true]',
            'TextView[text*="转存成功"] < View + Image[text="+SOMf8vIwWVqABk0AAAAASUVORK5CYII="]',
            'TextView[text="订购结果"] < View + Image[text="+SOMf8vIwWVqABk0AAAAASUVORK5CYII="]',
            'View > View > @Image[text.length=0][clickable=true][visibleToUser=true] + TextView[text^="您已成功订购"] + Image[text.length=0]',
            'View > @Image[text="+SOMf8vIwWVqABk0AAAAASUVORK5CYII="][clickable=true][visibleToUser=true] - View > TextView[text="我知道了"]',
            'View > Image[text="+SOMf8vIwWVqABk0AAAAASUVORK5CYII=1"]',
            'TextView[text="移动云盘体验评价"] < View + Image[clickable=false][visibleToUser=true][text="wMHmBwYPo98SAAAAABJRU5ErkJggg=="]',
            'View > View > TextView[text="活动公告"] + View + Button[text="我知道了"][clickable=true][visibleToUser=true]',
            '[text="我知道了"] <n View + Image[text="+SOMf8vIwWVqABk0AAAAASUVORK5CYII="][clickable=false][visibleToUser=true]',
            '[text="立即前往"] <3 View + Image[text="+SOMf8vIwWVqABk0AAAAASUVORK5CYII="]',
            'Dialog > View > View > TextView[text="知道啦"] + Image[text="wMHmBwYPo98SAAAAABJRU5ErkJggg=="][visibleToUser=true]',
            //'Dialog > View > View > TextView[text="知道啦"] + Image[text="wMHmBwYPo98SAAAAABJRU5ErkJggg=="][clickable=true][visibleToUser=true]',
            'TextView[text*="转存成功"] < View + Image[text="+SOMf8vIwWVqABk0AAAAASUVORK5CYII="]',
            'TextView[text="订购结果"] < View + Image[text="+SOMf8vIwWVqABk0AAAAASUVORK5CYII="]',
            'View > View > @Image[text.length=0][clickable=true][visibleToUser=true] + TextView[text^="您已成功订购"] + Image[text.length=0]',
            'View > @Image[text="+SOMf8vIwWVqABk0AAAAASUVORK5CYII="][clickable=true][visibleToUser=true] - View > TextView[text="我知道了"]',
            'View > Image[text="+SOMf8vIwWVqABk0AAAAASUVORK5CYII=1"]',
            'TextView[text="移动云盘体验评价"] < View + Image[clickable=false][visibleToUser=true][text="wMHmBwYPo98SAAAAABJRU5ErkJggg=="]',
          ],
          anyMatches: [
            '[text="去领取"] -2 [text="立即领奖"]',
            'WebView > View > View > View > TextView[text="立即领奖"]',
          ],
        },
      ],
    },
    {
      key: 3,
      name: '领奖完成',
      desc: '261223，添加 抽奖，弹窗，云朵领取成功',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 750, //261122,延长
          activityIds:
            'com.chinamobile.mcloud.client.component.web.H5WebViewMainActivity',
          excludeMatches: [
            'View > View > TextView[text="开启活动公告栏"]', //261207，排除 开启活动公告栏
          ],
          anyMatches: [
            'View > View > TextView[text="活动公告"] + View + Button[text="我知道了"][clickable=true][visibleToUser=true]',
            '[text="我知道了"] <n View + Image[text="+SOMf8vIwWVqABk0AAAAASUVORK5CYII="][clickable=false][visibleToUser=true]',
            '[text="立即前往"] <3 View + Image[text="+SOMf8vIwWVqABk0AAAAASUVORK5CYII="]',
            'Dialog > View > View > TextView[text="知道啦"] + Image[text="wMHmBwYPo98SAAAAABJRU5ErkJggg=="][visibleToUser=true]',
            //'Dialog > View > View > TextView[text="知道啦"] + Image[text="wMHmBwYPo98SAAAAABJRU5ErkJggg=="][clickable=true][visibleToUser=true]',
            'TextView[text*="转存成功"] < View + Image[text="+SOMf8vIwWVqABk0AAAAASUVORK5CYII="]',
            'TextView[text="订购结果"] < View + Image[text="+SOMf8vIwWVqABk0AAAAASUVORK5CYII="]',
            'View > View > @Image[text.length=0][clickable=true][visibleToUser=true] + TextView[text^="您已成功订购"] + Image[text.length=0]',
            'View > @Image[text="+SOMf8vIwWVqABk0AAAAASUVORK5CYII="][clickable=true][visibleToUser=true] - View > TextView[text="我知道了"]',
            //'View > Image[text="+SOMf8vIwWVqABk0AAAAASUVORK5CYII=1"]',
            'TextView[text="移动云盘体验评价"] < View + Image[clickable=false][visibleToUser=true][text="wMHmBwYPo98SAAAAABJRU5ErkJggg=="]',
            'Dialog > TextView[text="哎呀~答错啦!"] +n Button[text="分享给好友"] +2 TextView[text.length=0][clickable=true][visibleToUser=true]',
            'Dialog > TextView[text="恭喜你获得"] +n @TextView[clickable=true][visibleToUser=true] - View > Button[text="去云朵中心"]',
            'Dialog > TextView[text="恭喜您答对啦!"] +n TextView[text.length=0][clickable=true][visibleToUser=true]',
            'Dialog > View > View >  TextView[text="哎呀~"] +n Button[text="好的"] + TextView[text.length=0][clickable=true][visibleToUser=true]',
            'Dialog > View > View > TextView[text^="好可惜" || text*="明日可继续抽奖" || text*="云朵中心兑好礼"] + Button[text="前往云朵中心"] + TextView[clickable=true][visibleToUser=true]',
            'Dialog > View > View > TextView[text="开启自动备份且本月成功备份照片才可以兑换奖品哦~"] + @TextView[text="前往备份"][clickable=true][visibleToUser=true] + Image', //261223，弹窗，本月成功备份照片才可以兑换奖品，前往备份
            'Dialog > View > View > TextView[text="继续赚AI豆"] + Image[text="wMHmBwYPo98SAAAAABJRU5ErkJggg=="][clickable=true][visibleToUser=true]', //261223，弹窗，继续赚AI豆，X掉
          ],
        },
      ],
    },
    {
      key: 4,
      name: '1云朵喝奶茶',
      desc: '',
      rules: [
        {
          anyMatches: [
            '[text="移动云盘云朵中心"] [text="霸王茶姬" ] + [text*="券"] + * + *',
            '[text="移动云盘云朵中心"] [text="喜茶"] + [text*="券"] + * + *',
            '[text="移动云盘云朵中心"] [text="蜜雪冰城"] + [text*="券"] + * + *',
          ],
          resetMatch: 'match',
          activityIds:
            'com.chinamobile.mcloud.client.component.web.H5WebViewMainActivity',
        },
      ],
    },
    {
      key: 5,
      name: '云朵兑换，1云朵抢',
      desc: '',
      rules: [
        {
          matches: ['[text="兑换奖品"] Button[text="1云朵抢"]'],
          actionMaximum: 2,
          resetMatch: 'match',
          activityIds:
            'com.chinamobile.mcloud.client.component.web.H5WebViewMainActivity',
        },
      ],
    },
    {
      key: 6,
      name: '云朵兑换，获取验证码',
      desc: '',
      rules: [
        {
          matches: ['@[text="获取验证码"] + [text="取消"] + [text="确认兑换"]'],
          actionMaximum: 1,
          resetMatch: 'match',
          activityIds:
            'com.chinamobile.mcloud.client.component.web.H5WebViewMainActivity',
        },
      ],
    },
    {
      key: 7,
      name: '获取验证码',
      desc: '261226，领奖与获取验证码在同一页面，容易冲突',
      rules: [
        {
          actionMaximum: 3,
          resetMatch: 'match',
          excludeMatches: [
            'View > View  > TextView[text="安全验证"][visibleToUser=true]', //261226，排除 弹窗，安全验证
            'View > View  > TextView[text="拖动滑块完成拼图，获取验证码"][visibleToUser=true]', //261226，排除 弹窗，安全验证
          ],
          anyMatches: [
            'View > EditText + Button[text="获取验证码"][clickable=true][visibleToUser=true]', //261226，弹窗，领奖详情，获取验证码
            'View > View[id="smsCode"] > Button[text="获取验证码"][id="send"][clickable=true][visibleToUser=true]', //261219，弹窗，获取验证码
            '@[text="获得验证码"] + [text="确认办理"]',
          ],
          activityIds:
            'com.chinamobile.mcloud.client.component.web.H5WebViewMainActivity',
        },
      ],
    },
    {
      key: 8,
      name: '我的云朵，领云朵',
      desc: '261207，添加 可领取',
      rules: [
        {
          resetMatch: 'match',
          activityIds:
            'com.chinamobile.mcloud.client.component.web.H5WebViewMainActivity',
          anyMatches: [
            'WebView[text="移动云盘云朵中心"] > View > View > View > View > View > TextView[text^="+" && text$="可领取"][clickable=true][visibleToUser=true]', //261207，我的云朵，可领取，
            'WebView > View > View > View > View > TextView[text="奖品"] +n View > TextView[text^="+" && text$="可领取"][clickable=true][visibleToUser=true]',
            'WebView[text="移动云盘云朵中心"] > View > View > View > View > @TextView[clickable=false][visibleToUser=true][text.length=0] -n View > View > TextView[text="完成任务"]',
          ],
        },
      ],
    },
    {
      key: 9,
      name: '新活动8/16/20/12点云朵兑换，第1步，立即兑换',
      desc: '261223',
      rules: [
        {
          actionCd: 500,
          resetMatch: 'match',
          actionMaximum: 1,
          activityIds:
            'com.chinamobile.mcloud.client.component.web.H5WebViewMainActivity',
          excludeMatches: [
            'Dialog > View > View > TextView[text="取消"] + TextView[text="确认兑换"][visibleToUser=true]', //261223，取消，确认兑换
            'Dialog >n View > TextView[text="取消"] + TextView[text="确认兑换"][visibleToUser=true]', //261223，改通用
            'View > View  > TextView[text="安全验证"][visibleToUser=true]', //261223，排除 弹窗，安全验证
            'View > View  > TextView[text="拖动滑块完成拼图"][visibleToUser=true]', //261223，排除 弹窗，安全验证
          ],
          anyMatches: [
            'WebView[text="兑换奖品"] > View > View > View > Button[text="立即兑换"][clickable=true][visibleToUser=true]', //261223，立即兑换
            'WebView[text="兑换奖品"] >n View > Button[text="立即兑换"][clickable=true][visibleToUser=true]', //261223，改通用
          ],
        },
      ],
    },
    {
      key: 10,
      name: '新活动8/16/20/12点云朵兑换，第2步，确认兑换',
      desc: '261223',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 500,
          order: -10,
          actionMaximum: 2,
          activityIds:
            'com.chinamobile.mcloud.client.component.web.H5WebViewMainActivity',
          excludeMatches: [
            //'Dialog > View > View > TextView[text="取消"] + TextView[text="确认兑换"][visibleToUser=true]',//261223，取消，确认兑换
            //'Dialog >n View > TextView[text="取消"] + TextView[text="确认兑换"][visibleToUser=true]',//261223，改通用
            'View > View  > TextView[text="安全验证"][visibleToUser=true]', //261223，排除 弹窗，安全验证
            'View > View  > TextView[text="拖动滑块完成拼图"][visibleToUser=true]', //261223，排除 弹窗，安全验证
          ],
          anyMatches: [
            'Dialog > View > View > TextView[text="取消"] + TextView[text="确认兑换"][visibleToUser=true]', //261223，取消，确认兑换
            'Dialog >n View > TextView[text="取消"] + TextView[text="确认兑换"][visibleToUser=true]', //261223，改通用
          ],
        },
      ],
    },
    {
      key: 11,
      name: '弹窗，签到N天，X掉',
      desc: '260904，clickable=true',
      rules: [
        {
          resetMatch: 'match',
          activityIds:
            'com.chinamobile.mcloud.client.component.web.H5WebViewMainActivity',
          matches:
            'Dialog > View > View > @Image[text="wMHmBwYPo98SAAAAABJRU5ErkJggg=="][clickable=true][visibleToUser=true] - View > TextView[text="移动云盘体验评价"]',
        },
      ],
    },
    {
      key: 12,
      name: '弹窗，登陆，X掉',
      desc: '260904，clickable=true',
      rules: [
        {
          resetMatch: 'match',
          activityIds:
            'com.chinamobile.mcloud.client.component.web.H5WebViewMainActivity',
          matches:
            'View[id="msg-login-pop"] > View > Button[text="发送验证码"] + TextView + Button[text="登录"] +n TextView[clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 13,
      name: '弹窗，做任务',
      desc: '261219，排除转存资源',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          actionCd: 700, //261211加
          activityIds: '.client.component.web.H5WebViewMainActivity',
          excludeMatches:
            'View > View > TextView[text="转存资源签到"] + TextView[text="换一批 >"][clickable=true][visibleToUser=true]',
          anyMatches: [
            'View[id="login_pop"] > View > TextView[text="登录"] + TextView[text=""][clickable=true][visibleToUser=true]', //261204，弹窗，登录
            'View > View > TextView + TextView[text="去转存"][clickable=true][visibleToUser=true]',
            'View > View > TextView + TextView[text="去上传"][clickable=true][visibleToUser=true]',
            'View > View > TextView + TextView[text="去体验"][visibleToUser=true]',
            'View > View > TextView[text="返回领奖"][clickable=true][visibleToUser=true]',
            'WebView[text="智能抠图"] > View > View > TextView[text=""][clickable=true][visibleToUser=true] + @TextView[text=""][clickable=true][visibleToUser=true] + View > TextView[text="已为您优选美图秀秀能力进行处理"]', //261219，智能抠图，完成
            //'View > View > TextView[text="云端图片"][clickable=true][visibleToUser=true] + TextView[text="本地图片"]', //弹窗，AI消除，云端图片
          ],
        },
      ],
    },
    {
      key: 14,
      name: '弹窗，AI消除，云端图片',
      desc: '261204，排除转存资源，限1次',
      rules: [
        {
          resetMatch: 'app',
          action: 'clickCenter',
          actionCd: 10000,
          //actionMaximum: 1,//261204，取消
          activityIds: '.client.component.web.H5WebViewMainActivity',
          excludeMatches: [
            'View > View > TextView[text="转存资源签到"] + TextView[text="换一批 >"][clickable=true][visibleToUser=true]',
            'View[id="login_pop"] > View > TextView[text="登录"] + TextView[text=""][clickable=true][visibleToUser=true]', //261204，弹窗，登录
          ],
          anyMatches: [
            'View > View > @TextView[text="云端图片"][clickable=true][visibleToUser=true] + TextView[text="本地图片"]', //弹窗，AI消除，云端图片
          ],
        },
      ],
    },
    {
      key: 15,
      name: '弹窗，做任务，转存资源签到，点击转存',
      desc: '261024',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 5000,
          activityIds: '.client.component.web.H5WebViewMainActivity',
          anyMatches: [
            'View > View > TextView[text="转存资源签到"] + TextView[text="换一批 >"][clickable=true][visibleToUser=true] +n View > TextView[text="点击转存 >"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 16,
      name: '弹窗，转存资源签到，换一批',
      desc: '261106，换一批',
      rules: [
        {
          resetMatch: 'match',
          activityIds: '.client.component.web.H5WebViewMainActivity',
          actionCd: 2000, //261122,延长
          excludeMatches: [
            'View > View > TextView[text="转存资源签到"] + TextView[text="换一批 >"][clickable=true][visibleToUser=true] +n View > TextView[text="点击转存 >"][clickable=true][visibleToUser=true]',
          ],
          anyMatches: [
            'View > View > TextView[text="转存资源签到"] + @TextView[text="换一批 >"][clickable=true][visibleToUser=true] +n View > TextView[text!="点击转存 >"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 17,
      name: '弹窗，领奖详情，X掉',
      desc: '261226，添加  去使用，我已了解',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 2000,
          activityIds: '.client.component.web.H5WebViewMainActivity',
          anyMatches: [
            'Dialog > View > View > TextView[text="前往使用"] + Image[text="wV0oqIyVxieWzUDyqRYK8nxUu51l2VkUYQD+ApgVJy796bcDAAAAAElFTkSuQmCC"][clickable=true][visibleToUser=true]', //261227，弹窗，领奖详情，去使用，X掉
            'Dialog > View > View > TextView[text="我已了解"][clickable=true][visibleToUser=true] + Image[text="wV0oqIyVxieWzUDyqRYK8nxUu51l2VkUYQD+ApgVJy796bcDAAAAAElFTkSuQmCC"][clickable=true][visibleToUser=true]', //261127，弹窗，领奖详情，我已了解，X掉
          ],
        },
      ],
    },
    {
      key: 18,
      name: '返回',
      desc: '261219',
      rules: [
        {
          action: 'back',
          resetMatch: 'match',
          activityIds: '.client.component.web.H5WebViewMainActivity',
          matches:
            'WebView[text="智能抠图"][visibleToUser=true] > View > View > TextView[text="已帮您保存到：[文件-AI空间-其他AI工具-智能抠图] 啦"][visibleToUser=true]',
        },
      ],
    },
    {
      key: 19,
      name: '开启通知',
      desc: '251205',
      rules: [
        {
          matches: [
            '* + @[vid="btn_push_notice_close_dialog"] + * [vid="btn_push_notice_open"][text="马上开启"]',
          ],
          fastQuery: true,
          resetMatch: 'match',
          activityIds: ['com.chinamobile.mcloud.client.ui.MenuActivity'],
        },
      ],
    },
    {
      key: 20,
      name: '弹窗',
      desc: '251118，增加开启通知',
      rules: [
        {
          anyMatches: [
            '@[vid="btn_push_notice_close_dialog"] + * > [vid="tv_header_title"][text="开启中国移动云盘通知"]',
            '[vid="rl_container"] + [vid="iv_close"]',
          ],
          fastQuery: true,
          resetMatch: 'match',
          activityIds: ['com.chinamobile.mcloud.client.ui.MenuActivity'],
        },
      ],
    },
    {
      key: 21,
      name: '发现新版本',
      desc: '251208',
      rules: [
        {
          matches: [
            '@[vid="bn_cancel"] + [vid="upgrade_title"][text="发现新版本"]',
          ],
          fastQuery: true,
          resetMatch: 'match',
          activityIds:
            'com.chinamobile.mcloud.client.ui.setting.UpgradeActivity',
        },
      ],
    },
    {
      key: 22,
      name: '服务通知，X掉',
      desc: '260702',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'com.mcloud.circle.ui.main.CircleMainActivity',
          matches:
            'LinearLayout > ImageView[vid="ad_iv"] + ImageView[vid="close_iv"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 23,
      name: 'AI相机任务，前往查看',
      desc: '261229',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'com.chinamobile.camera.ui.AICameraXActivity',
          anyMatches: [
            'ViewGroup[vid="aiCameraTipLayout"] > FrameLayout[vid="cvRepeat"] + TextView[text="完成"][vid="tvComplete"][clickable=true][visibleToUser=true]', //261216，
            'ViewGroup > LinearLayout > TextView[text="图片正在上传"] + TextView[text="前往查看"][vid="tv_to_upload_manager"][clickable=true][visibleToUser=true]',
            'LinearLayout > @ImageView[vid="ivRightIcon"] + TextView[text="相册导入"][vid="tvRightText"][clickable=true][visibleToUser=true]', //261229，相册导入
          ],
        },
      ],
    },
    {
      key: 24,
      name: 'AI相机任务，完成并上传',
      desc: '261216',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds:
            'com.chinamobile.camera.ui.edit.AiTakePicPreviewActivity',
          matches:
            'LinearLayout > LinearLayout > TextView[text="完成并上传"][vid="tv_upload"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 25,
      name: '手机图片，新建文件夹，确认',
      desc: '261221',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'com.mcloud.upload.selector.ui.NDCloudPathActivity',
          matches:
            'LinearLayout > LinearLayout[vid="ll_create_new_folder"] + TextView[text="确认"][vid="btn_ok"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 26,
      name: '弹窗，推荐您开启流量自动备份哦，不允许',
      desc: '',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: [
            'com.mcloud.backup.ui.image.BackupImageVideoMainActivity1',
            'com.mcloud.backup.ui.image.BackupImageVideoMainActivity2',
            'com.mcloud.backup.ui.image.BackupImageVideoMainActivity3',
            'com.mcloud.backup.ui.image.BackupImageVideoMainActivity4',
          ],
          matches:
            'LinearLayout > TextView[vid="tv_title"][text="推荐您开启流量自动备份哦"] +n LinearLayout > @TextView[vid="btn_cancel"][text="不允许"][clickable=true][visibleToUser=true] + TextView + TextView[text="允许"][vid="btn_ok"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 27,
      name: '占位27，弹窗，推荐您开启流量自动备份哦，不允许',
      desc: '',
      rules: [
        {
          //fastQuery: true,
          resetMatch: 'match',
          activityIds: [
            'com.mcloud.backup.ui.image.BackupImageVideoMainActivity1',
            'com.mcloud.backup.ui.image.BackupImageVideoMainActivity2',
            'com.mcloud.backup.ui.image.BackupImageVideoMainActivity3',
            'com.mcloud.backup.ui.image.BackupImageVideoMainActivity4',
          ],
          matches:
            'LinearLayout > TextView[vid="tv_title"][text="推荐您开启流量自动备份哦"] +n LinearLayout > @TextView[vid="btn_cancel"][text="不允许"][clickable=true][visibleToUser=true] + TextView + TextView[text="允许"][vid="btn_ok"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 28,
      name: '弹窗，更新协议，同意并继续',
      desc: '261224',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: '.client.ui.logo.ProtocolActivity',
          matches:
            'LinearLayout > @Button[text="同意并继续"][vid="btn_confirm"][clickable=true][visibleToUser=true] + TextView[text="不同意，进入游客模式"][vid="btn_disagree"]',
        },
      ],
    },
    {
      key: 29,
      name: '弹窗，请选择照片，',
      desc: '261227',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds:
            '.client.albumpage.component.albumselect.selectcloud.SelectCloudImageByWebActivity',
          matches:
            'ImageView[vid="iv_select"] - ImageView < FrameLayout <<n FrameLayout + FrameLayout > LinearLayout > TextView[text="完成"][vid="singleConfirmText"][clickable=true][visibleToUser=true]',
        },
      ],
    },
  ],
});
