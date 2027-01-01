import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.tencent.mm',
  name: '微信',
  groups: [
    {
      key: 1,
      name: '立即打开',
      desc: '261229，增加光大，交行，华夏，邮储，交行，小程序跳转，民生，工行，翼支付，浦发，建云闪付，行，农行,原规则[id="app"] >2 [text="立即打开"]',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 800,
          forcedTime: 3000,
          activityIds: 'com.tencent.mm.plugin.webview.ui.tools.MMWebViewUI',
          excludeMatches: [
            'View > View[childCount=2] > @TextView[text=""][clickable=true][visibleToUser=true] - View[childCount=1] > TextView[text=""][clickable=true][visibleToUser=true]', //261212，弹窗，网络开小差了，等会再试吧，刷新重试，X掉，无ID无文字，
          ],
          anyMatches: [
            'TextView[text^="即将跳转到第三方网站"] <<n LinearLayout + LinearLayout > LinearLayout > Button[text="取消"][vid="mm_alert_cancel_btn"] + ImageView + Button[text="确认跳转" || text="允许"][vid="mm_alert_ok_btn"][clickable=true][visibleToUser=true]', //261104，即将跳转
            'TextView[text^="即将打开"] <<n LinearLayout + LinearLayout > LinearLayout > Button[text="取消"][vid="mm_alert_cancel_btn"] + ImageView + Button[text="允许"][vid="mm_alert_ok_btn"][clickable=true][visibleToUser=true]', //261105，即使打开
            'TextView[text^="即将离开微信"] <<n LinearLayout + LinearLayout > LinearLayout > Button[text="取消"][vid="mm_alert_cancel_btn"] + ImageView + Button[text="允许"][vid="mm_alert_ok_btn"][clickable=true][visibleToUser=true]', //261105，离开微信
            'View > TextView[text^="即将打开"] + View > View[desc="取消"] + @View[desc="打开"][clickable=true][visibleToUser=true] > TextView[text="打开"]', //261106，弹窗，即将打开 “美团外卖丨外卖美食奶茶咖啡水果”小程序
            '@LinearLayout[clickable=false][visibleToUser=true] > TextView[text="前往图中包含的小程序"] + FrameLayout > LinearLayout[childCount=3] > ImageView + TextView[text="工行服务"]', //261125，弹窗，工行服务
            'View > @View[clickable=true][visibleToUser=true][childCount=2] > Image[text="b7d049161c54463e9b531bc4f5a8606d20261116"] + Image[text="407e285ed39c4423a167f7d7a18c507820250618"]', //261212，移动小程序，抢话费兑换券
            'View > @View[clickable=true][visibleToUser=true][childCount=2] > Image[text="03a9e258e217489aa483b36935cd0aa420261116"] + Image[text="407e285ed39c4423a167f7d7a18c507820250618"]', //261212，移动小程序，抢话费加赠券
            'Dialog[text="即将打开小程序"] > View > View > Button[text="取消"] + Button[text="允许"][clickable=true][visibleToUser=true]', //261229，公众号里跳转小程序，即将打开，允许
            //'View > @View[clickable=true][visibleToUser=true][childCount=2] > Image[text="b7d049161c54463e9b531bc4f5a8606d20261116"] + Image[text!^="mgrupload"]', //261211，移动小程序，抢话费兑换券
            '[id="js_link_dialog_body"][text*="打开"] + * > [id="js_link_dialog_ok"][text="允许"]',
            '[id="launch-btn" || id="wx-launch-btn"] >n [id="btn_mywechat" || id="wechat-btn" ][text="立即打开"]',
            '[id="wxOpenLunchApp"] [text^="立即打开"] + [id="launch-btn"]',
            '[text="云闪付"] [id="btn-normal-download"][desc="打开"]',
            '[text^="即将打开" && text$="小程序"] + * > [desc="打开"]',
            'View[id="weixin-btn"] @View[clickable=true] > Image[text="goBtn"]',
            '[id="launch-app-btn"] >n Button[text="打开"]',
            '[id="app"] [text="打开小程序"]',
            '@View > [text="点击打开手机银行"  || text="打开手机银行"]',
            'View > View > [text="手机号登录/注册"] + [text="打开交行APP领奖"]',
            'WebView[text="华夏银行"] >n [text="立即打开"]',
            '[id="launch-btn" || id="launch_btn" || id="launchApp"] >n [id="app"] > *',
          ],
        },
      ],
    },
    {
      key: 2,
      name: '糖的报单',
      desc: '261212，添加 工行服务，光大财富月历红包，华夏已领取已核销，排除中信活动规则，中信活动，中信抽奖，华夏红包领取，继续访问，知道了，是否继续上传',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 700,
          forcedTime: 3000,
          activityIds: 'com.tencent.mm.plugin.webview.ui.tools.MMWebViewUI',
          excludeMatches: [
            'View > View > TextView[text="权益领取中，请稍后"][visibleToUser=true]',
            'View > View >  TextView[text="权益领取成功"] +2 Button[text="我知道了"][clickable=true][visibleToUser=true]',
            'View[text="我的足迹"] + View > TextView[text.length=0][clickable=true][visibleToUser=true] - View >n TextView[text="“小信之家”活动规则"]',
          ],
          anyMatches: [
            'View > View[childCount=2] > @TextView[text=""][clickable=true][visibleToUser=true] - View[childCount=1] > TextView[text=""][clickable=true][visibleToUser=true]', //261212，弹窗，网络开小差了，等会再试吧，刷新重试，X掉，无ID无文字，
            'TextView[text$="申请"] <<n LinearLayout + TextView[text="你的昵称、头像"] + LinearLayout + LinearLayout > Button[text="取消"] + View + Button[text="允许"][clickable=true][visibleToUser=true]', //261203，弹窗，申请昵称和头像，允许
            'View > TextView[text="小提示"] + View + View > @View[desc="确定"][clickable=true][visibleToUser=true] > TextView[text="确定"]',
            'View > View > @View[desc="我已阅读并关闭窗口"][clickable=true][visibleToUser=true] > TextView[text="我已阅读并关闭窗口"]',
            'View > TextView[text^="微信红包" && text$="元"] +n View > Button[text="立即领取"][clickable=true][visibleToUser=true]',
            '@TextView[clickable=true][visibleToUser=true] - View > TextView[text="谢谢参与"] +n View[desc="我知道了"] > TextView[text="我知道了"]',
            '@TextView[clickable=true][visibleToUser=true] - View > Image[text="80316b63-f34b-4ba7-bc99-527e68bd5cac"] + TextView[text^="恭喜你获得"] +n View[desc="查看我的礼品"] > TextView[text="查看我的礼品"]',
            '@LinearLayout[clickable=false][visibleToUser=true] > TextView[text="前往图中包含的小程序"] + FrameLayout > LinearLayout[childCount=3] > ImageView + TextView[text="工行服务"]', //261125，弹窗，工行服务
            '@[text="批量上传"] + [text*="知道了"]',
            '[text="操作提示"] + [text="上传成功，是否继续上传？"] + * > [text="取消"]',
            '@[text="继续访问"] +n * > [desc="申请恢复访问"]',
            'View[text="我的足迹"] + View > TextView[text.length=0][clickable=true][visibleToUser=true]',
            '@Button[vid="actionbar_up_indicator"][clickable=true][visibleToUser=true] <<n FrameLayout - FrameLayout >n WebView[text="权益领取"] >n View > TextView[text="支付宝立减金0.3元"] + * + View > TextView[text="已领取" || text="已核销"][clickable=false][visibleToUser=true]',
            'WebView[text$="月财富月历"] > View > @TextView[text.length=0][clickable=true][visibleToUser=true] - View > TextView[text$="元"] + TextView[text.length=0]', //光大财富月历红包
            'WebView[text$="月财富月历"] > View > @TextView[text.length=0][clickable=true][visibleToUser=true] - TextView[text.length=0][clickable=true][visibleToUser=true] - View > TextView[text="该兑奖码已被使用"]', //光大财富月历红包
          ],
        },
      ],
    },
    {
      key: 3,
      name: '菜单，识别图中的二维码',
      desc: '270101，添加 打开链接，勾选人脸验证',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          actionDelay: 2000,
          activityIds: 'com.tencent.mm.plugin.webview.ui.tools.MMWebViewUI',
          anyMatches: [
            'View > @TextView[text="打开链接"][visibleToUser=true] +  TextView[text="复制链接"] +  TextView[text="生成二维码"]', //270101，弹窗，打开链接，
            //'Image[text="mgrupload.d920b658d45a452b91a451b6f770ca1920260715"] - Image[text="b7d049161c54463e9b531bc4f5a8606d20261116"] <<n FrameLayout + FrameLayout >n Button[vid="actionbar_up_indicator"]', //261221，移动抢话费券，已抢完，X掉
            'View > View > TextView[text="人脸验证"] +n View > View > CheckBox[checked=false][clickable=true][visibleToUser=true]',
            '@LinearLayout[clickable=true][visibleToUser=true] > LinearLayout > LinearLayout > TextView[text="识别图中的二维码"]',
            '[text="识别图中的二维码"]',
          ],
        },
      ],
    },
    {
      key: 4,
      name: '话费券已抢完，X掉',
      desc: '261224',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          forcedTime: 3000,
          action: 'clickCenter',
          activityIds: 'com.tencent.mm.plugin.webview.ui.tools.MMWebViewUI',
          anyMatches: [
            'Image[text="mgrupload.d920b658d45a452b91a451b6f770ca1920260715"] - Image[text="b7d049161c54463e9b531bc4f5a8606d20261116"] <<n FrameLayout + FrameLayout >n Button[vid="actionbar_up_indicator"][clickable=true][visibleToUser=true]', //261221，移动抢话费券，已抢完，X掉
            'Image[text="mgrupload.d920b658d45a452b91a451b6f770ca1920260715"] - Image[text="b7d049161c54463e9b531bc4f5a8606d20261116"] <<n FrameLayout + FrameLayout >n Button[vid="actionbar_up_indicator"][visibleToUser=true]', //261221，移动抢话费券，已抢完，X掉
            //name: '需要获取你的地理位置，否，',
            //desc: 'D，251231，先不启用避免误杀',
            //[text*="需要获取你的地理位置"] <<n * + * [vid="mm_alert_cancel_btn"][text="否"]
            //activityIds: 'com.tencent.mm.plugin.webview.stub.WebViewStubTempUI'
          ],
        },
      ],
    },
    {
      key: 5,
      name: '弹窗，建行社保卡活动公告，X掉',
      desc: '261016',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 10,
          action: 'clickCenter',
          activityIds: 'com.tencent.mm.plugin.webview.ui.tools.MMWebViewUI',
          anyMatches: [
            'View > View > TextView[text="尊敬的客户："] +n TextView[text.length=0][clickable=true][visibleToUser=true]',
            'WebView[text*="建行社保卡" || text*="社保卡福利日"] > View >n @Image[visibleToUser=true][clickable=true][text="NWJ6tc6mwaKQfgbADXAJPIxaVNUQJguwpoNgAy0x2ew8SgXab+AzNTubJfuAmp7HtQL5K8AARxBdk+5zMOgAAAAASUVORK5CYII="] - View >n TextView[text*="建行社保福利日" || text^="尊敬的客户"]',
          ],
        },
      ],
    },
    {
      key: 6,
      name: '建行社保卡，勾选同意',
      desc: '261016，添加 非建行社保卡活动',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 300,
          action: 'clickCenter',
          activityIds: 'com.tencent.mm.plugin.webview.ui.tools.MMWebViewUI',
          anyMatches: [
            'WebView[text*="建行社保卡" || text*="社保卡福利日"] > View > View > View > CheckBox[clickable=true][checked=false][visibleToUser=true]',
            'View > View > CheckBox[clickable=true][checked=false][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 7,
      name: '建行社保卡，勾选同意后，立即参与',
      desc: '261022',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 10,
          activityIds: 'com.tencent.mm.plugin.webview.ui.tools.MMWebViewUI',
          anyMatches: [
            'WebView[text*="建行社保卡" || text*="社保卡福利日"] > View > View > View > CheckBox[checked=true] +2 CheckBox[checked=true] +2 Image[text="loginBtn.f302f730"][visibleToUser=true]',
            'View > View > CheckBox[checked=true][visibleToUser=true] +n CheckBox[checked=true][visibleToUser=true] +n Image[text="loginBtn.f302f730"][visibleToUser=true]',
            'View > View > CheckBox[checked=true][visibleToUser=true] +n CheckBox[checked=true][visibleToUser=true] +n Image[text="loginBtn.032f23f5"][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 8,
      name: '弹窗，建行社保卡活动，好的',
      desc: '261016',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 100,
          activityIds: 'com.tencent.mm.plugin.webview.ui.tools.MMWebViewUI',
          anyMatches: [
            'Dialog > TextView[text="温馨提示"] +n View > Button[text="好的"][clickable=true][visibleToUser=true]',
            'WebView[text*="建行社保卡" || text*="社保卡福利日"] > View > Dialog > View > Button[text="好的"][visibleToUser=true]',
            'Dialog > TextView[text="温馨提示"] + TextView + View > Button[text="好的"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 9,
      name: '湖北邮政e权益，达标1万元，抽奖',
      desc: '260918',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.tencent.mm.plugin.webview.ui.tools.MMWebViewUI',
          actionCd: 2000,
          anyMatches: [
            'WebView > View > TextView[text="金额达标抽好礼"] + TextView[text="达标1万元"] + View > @View[clickable=true][visibleToUser=true] > TextView[text="抽奖"] + View[text!="0次"]',
            'TextView[text="达标1万元"] + View > View > @TextView[text="抽奖"][clickable=false][visibleToUser=true] + View[text!*="0"]',
          ],
        },
      ],
    },
    {
      key: 10,
      name: '湖北邮政e权益，连续达标有豪礼，抽奖',
      desc: '260918，排除一万，绑卡交易满3天，绑卡交易满6天，绑卡交易满9天',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.tencent.mm.plugin.webview.ui.tools.MMWebViewUI',
          actionCd: 2000,
          excludeMatches: [
            'WebView > View > TextView[text="金额达标抽好礼"] + TextView + View > @View[clickable=true] > TextView[text="抽奖"] + View[text!="0次"]',
            'TextView[text="达标1万元"] + View > View > @TextView[text="抽奖"][clickable=false][visibleToUser=false] + View[text!*="0"]',
          ],
          anyMatches: [
            'TextView[text="连续达标有豪礼"] +n TextView[text^="绑卡交易满"] + @View[clickable=true][visibleToUser=true] > TextView[text="抽奖"] + View[text!="0次"]',
          ],
        },
      ],
    },
    {
      key: 11,
      name: '湖北邮政e权益，开始抽奖',
      desc: '260918',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 7000, //抽奖要6秒，对话框弹出到返回要3秒
          forcedTime: 8000,
          activityIds: 'com.tencent.mm.plugin.webview.ui.tools.MMWebViewUI',
          excludeMatches: [
            'WebView > View > TextView[text="金额达标抽好礼"] + TextView[text="达标1万元"] + View > @View[clickable=true] > TextView[text="抽奖"] + View[text!="0次"]',
            'TextView[text="连续达标有豪礼"] +n TextView[text^="绑卡交易满"] + @View[clickable=true] > TextView[text="抽奖"] + View[text!="0次"]',
          ],
          matches:
            'Image[clickable=true][visibleToUser=true] < @View[clickable=false][visibleToUser=true] + [text!="剩余次数：0次" && text^="剩余次数："]',
        },
      ],
    },
    {
      key: 12,
      name: '湖北邮政e权益，抽奖弹窗，确认',
      desc: '260924，添加 绑定提示',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.tencent.mm.plugin.webview.ui.tools.MMWebViewUI',
          actionCd: 6000, //抽奖要6秒，对话框弹出到返回要3秒
          anyMatches: [
            'WebView[text="绑卡有礼"] > Dialog > TextView[text="兑换成功"] + View > Button[text="确认"][clickable=true][visibleToUser=true]',
            'View > View[childCount=3] > TextView[text$="碎片"] + @TextView[text="确认"][clickable=true][visibleToUser=true] + TextView[text^="请及时兑换"]', //261118，弹窗，中奖信息，碎片，确认
            //'View > @TextView[text="确认"][clickable=true][visibleToUser=true] + TextView[text="请及时兑换，每月15号刷新，过期失效"]',
            //'View[childCount=3] > @[text="确认"] + [text^="请及时兑换，每月15号刷新"]',
            '@[text="确认"] + [text^="请及时兑换，每月15号刷新"]',
          ],
        },
      ],
    },
    {
      key: 13,
      name: '湖北邮政e权益，抽奖弹窗，碎片，返回',
      desc: '260831，',
      rules: [
        {
          resetMatch: 'match',
          action: 'back',
          actionCd: 2000,
          activityIds: 'com.tencent.mm.plugin.webview.ui.tools.MMWebViewUI',
          anyMatches: [
            'WebView[text="绑卡有礼"] > View > TextView[text*="我的碎片 (仅显示近三个月记录)"][clickable=false][visibleToUser=true]',
            '[text="绑卡有礼"] [text^="X" && text$="我的碎片"] + [text="碎片 + 0.1"] + [text*="-" && text*=":"]',
          ],
        },
      ],
    },
    {
      key: 14,
      name: '湖北邮政e权益，抽奖弹窗，立减金，返回',
      desc: '260519，限18号打开，其余时间关闭',
      rules: [
        {
          resetMatch: 'match',
          action: 'back',
          actionCd: 700,
          activityIds: 'com.tencent.mm.plugin.webview.ui.tools.MMWebViewUI',
          matches:
            '[text="未兑换"] + [text="已兑换"] + [text="已失效"] + [text="兑换失败"]',
        },
      ],
    },
    {
      key: 15,
      name: '弹窗，华夏银行立减金领取',
      desc: '261221，clickable=true，添加 闲鱼链接，右上角三点菜单',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 1,
          activityIds: 'com.tencent.mm.plugin.webview.ui.tools.MMWebViewUI',
          anyMatches: [
            'View > TextView[text="一键登录"] + TextView + View > @TextView[text=""][clickable=true][visibleToUser=true] + TextView[text="查看并同意"]', //261221，弹窗，一键登录，勾选 同意
            'WebView[text="财富相伴，年终有礼"] > View > View + TextView[clickable=true][visibleToUser=true]', //261129，弹窗，光大，年终有礼，X掉
            'View > TextView[clickable=true][visibleToUser=true] + View > Button[text="我知道了"][clickable=true][visibleToUser=true]',
            'WebView[text="中国光大银行"] <<n FrameLayout + FrameLayout >n  ImageView[desc="更多信息"][clickable=true][visibleToUser=true]', //261110，光大银行，右上角三角菜单
            'WebView[text="闲鱼"] <<n * + * [desc="更多信息"]',
          ],
        },
      ],
    },
    {
      key: 16,
      name: '碎片换好礼，25碎片换50立减券',
      desc: '261018',
      rules: [
        {
          resetMatch: 'match',
          activityIds: '.plugin.webview.ui.tools.MMWebViewUI',
          anyMatches: [
            'TextView[text~="我的碎片 X[3-4]{2,}.\\\\d?"] + TextView[text="碎片记录"] + View > Image[text="50.0bb93c5e"][clickable=true][visibleToUser=true]',
            'TextView[text~="我的碎片 X2[5-9].\\\\d?"] + TextView[text="碎片记录"] + View > Image[text="50.0bb93c5e"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 17,
      name: '碎片换好礼，50碎片换100立减券',
      desc: '261018',
      rules: [
        {
          resetMatch: 'match',
          activityIds: '.plugin.webview.ui.tools.MMWebViewUI',
          anyMatches: [
            'TextView[text~="我的碎片 X[5-9][0-9]{2,}.\\\\d?"] + TextView[text="碎片记录"] + View > Image[text="100.7398bdef"][clickable=true][visibleToUser=true]',
            'TextView[text~="我的碎片 X[0-9]{3,}.\\\\d?"] + TextView[text="碎片记录"] + View > Image[text="100.7398bdef"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 18,
      name: '弹窗，碎片兑换好礼，确定',
      desc: '261119',
      rules: [
        {
          resetMatch: 'match',
          activityIds: '.plugin.webview.ui.tools.MMWebViewUI',
          anyMatches: [
            'View > View > TextView[text="取消"] + @TextView[text="确定"][clickable=true][visibleToUser=true] + TextView[text^="请及时兑换" && text$="过期失效"]', //261119，弹窗，碎片兑换好礼，确定
          ],
        },
      ],
    },
    {
      key: 19,
      name: '微信二维码，长按，跳工行服务',
      desc: '261103',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: '.ui.chatting.gallery.ImageGalleryUI',
          matches:
            'TextView[text="保存图片"] <n LinearLayout < RecyclerView +n LinearLayout @LinearLayout[clickable=true][visibleToUser=true] TextView[text="工行服务"] + TextView[text="小程序码"]',
        },
      ],
    },
    {
      key: 20,
      name: '图片，再次保存',
      desc: '260725',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.tencent.mm.ui.chatting.gallery.ImageGalleryUI',
          matches:
            'RecyclerView > LinearLayout > RelativeLayout > LinearLayout > TextView[clickable=false][visibleToUser=true][text="再次保存"]',
        },
      ],
    },

    {
      key: 21,
      name: '公众号里跳转小程序',
      desc: '261106，增加工行',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 100,
          activityIds:
            'com.tencent.mm.plugin.brandservice.ui.timeline.preload.ui.TmplWebViewMMUI',
          anyMatches: [
            'Dialog > View > TextView[text^="即将打开新的页面"] + View > Button[id="js_link_dialog_cancel"][text="取消"][clickable=true][visibleToUser=true] + Button[id="js_link_dialog_ok"][text="允许"][clickable=true][visibleToUser=true]', //261106，弹窗，公众号里跳转小程序，即将打开
            'Dialog > View > TextView[text^="即将打开"] +n View > Button[id="js_link_dialog_cancel"][text="取消"][clickable=true][visibleToUser=true] + Button[id="js_link_dialog_ok"][text="允许"][clickable=true][visibleToUser=true]', //26111，公众号里 即将打开公众号 的内容，允许
            'TextView[text^="即将跳转到第三方网站"] <<n LinearLayout + LinearLayout > LinearLayout > Button[text="取消"][vid="mm_alert_cancel_btn"] + ImageView + Button[text="确认跳转" || text="允许"][vid="mm_alert_ok_btn"][clickable=true][visibleToUser=true]', //261104，即将跳转
            //'[text^="即将"] <<n * + * [vid="mm_alert_cancel_btn"][text="取消"] +n [vid="mm_alert_ok_btn"][text="确认跳转" || text="允许"]',
            '[id="js_link_dialog_body"][text*="打开"] + * > [id="js_link_dialog_ok"][text="允许"]',
            '[text="get_prize_title.dc05dc4a"] +n * > [text="立即前往"]',
            '[id="js_minipro_dialog_head"][text="即将打开小程序"] <<n * +n * > [id="js_minipro_dialog_ok"][text="允许"]',
          ],
        },
      ],
    },
    {
      key: 22,
      name: '弹窗，公众号长按微信二维码，菜单，工行服务',
      desc: '261109',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds:
            '.plugin.brandservice.ui.timeline.preload.ui.TmplWebViewMMUI',
          anyMatches: [
            '@LinearLayout[clickable=false][visibleToUser=true] > TextView[text="前往图中包含的小程序"] + FrameLayout > LinearLayout[childCount=3] > ImageView + TextView[text="工行服务"]', //261109，公众号中微信二维码长按，工行服务
            '@LinearLayout[clickable=false][visibleToUser=true] > TextView[text="前往图中包含的小程序"] + FrameLayout > LinearLayout[childCount=3] > ImageView + TextView[text="微信支付月月刷"]', //261130，公众号中微信二维码长按，月月刷
          ],
        },
      ],
    },
    {
      key: 23,
      name: 'openim字样的联系人或群，点击',
      desc: '261012',
      rules: [
        {
          resetMatch: 'match',
          activityIds: '.ui.LauncherUI',
          actionCd: 2500,
          matches:
            'ListView > @LinearLayout[clickable=true][visibleToUser=true] TextView - LinearLayout > View[text$="@openim"]',
        },
      ],
    },
    {
      key: 24,
      name: '图片，再次保存2',
      desc: '261201，添加 跳工行服务',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'com.tencent.mm.ui.LauncherUI',
          anyMatches: [
            'TextView[text="保存图片"] <n LinearLayout < RecyclerView +n LinearLayout @LinearLayout[clickable=true][visibleToUser=true] TextView[text="微信支付月月刷"] + TextView[text="小程序码"]', //261201，，长按，跳月月刷
            'TextView[text="保存图片"] <n LinearLayout < RecyclerView +n LinearLayout @LinearLayout[clickable=true][visibleToUser=true] TextView[text="工行服务"] + TextView[text="小程序码"]', //261106，长按，跳工行服务
            'RecyclerView > @LinearLayout[clickable=true][visibleToUser=true] > RelativeLayout > LinearLayout > TextView[text="再次保存"]',
          ],
        },
      ],
    },
    {
      key: 25,
      name: '对方还不是你的朋友，点击',
      desc: '261012',
      rules: [
        {
          resetMatch: 'match',
          activityIds: '.ui.LauncherUI',
          //actionCd: 2500,
          anyMatches: [
            'RelativeLayout > LinearLayout > LinearLayout > LinearLayout[desc="提示,对方还不是你的朋友"][clickable=true][visibleToUser=true]',
            'TextView[text="保存图片"] <n LinearLayout < RecyclerView +n LinearLayout @LinearLayout[clickable=true][visibleToUser=true] TextView[text="工行服务"] + TextView[text="小程序码"]', //261106，长按，跳工行服务
          ],
        },
      ],
    },

    {
      key: 26,
      name: '不显示该聊天，不显示',
      desc: '260123',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          actionCd: 700,
          activityIds: 'com.tencent.mm.ui.LauncherUI',
          anyMatches:
            //'FrameLayout > ListView[childCount=4] > TextView[text="标为未读"] + TextView[text="取消置顶"] + @TextView[text="不显示该聊天"][clickable=true][visibleToUser=true] + TextView[text="删除该聊天"]',//弹窗，右键菜单，不显示该聊天
            'TextView[text="不显示该聊天?"] <<n LinearLayout + LinearLayout > LinearLayout > Button[text="取消"][vid="mm_alert_cancel_btn"] + ImageView + Button[text="不显示"][vid="mm_alert_ok_btn"][clickable=true][visibleToUser=true]', //261105，弹窗，不显示该聊天，取消 or 不显示
        },
      ],
    },
    {
      key: 27,
      name: '同程抢单，慎用',
      desc: 'D，261018',
      rules: [
        {
          actionCd: 3000,
          resetMatch: 'match',
          activityIds: 'com.tencent.mm.ui.LauncherUI',
          matches:
            'TextView[text*="同程来一个" || text*="收同程广东" || text*="江西五折券"] < * - TextView[text="车头-那年盛夏电影票" || text="hua"] < LinearLayout[childCount=4] <<n RelativeLayout[index=parent.childCount.minus(1)] <n RecyclerView <<n FrameLayout + FrameLayout >n RelativeLayout > Button[text="发送"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 28,
      name: '领红包',
      desc: '260119',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'com.tencent.mm.ui.LauncherUI',
          matches:
            '@LinearLayout > [vid="bge"] [vid="aaa"][index=parent.childCount.minus(1)]',
        },
      ],
    },
    {
      key: 29,
      name: '打开红包',
      desc: '260130',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          activityIds:
            'com.tencent.mm.plugin.luckymoney.ui.LuckyMoneyNewReceiveUI',
          matches:
            '@ImageButton[desc="开"] + Button[desc="开"] <<n * + ImageView[desc="关闭"]',
        },
      ],
    },
    {
      key: 30,
      name: '领完红包返回',
      desc: 'D，260130',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds:
            'com.tencent.mm.plugin.luckymoney.ui.LuckyMoneyNewDetailUI',
          matches:
            '@ImageView[desc="返回"] + ImageView[desc="更多"] + * [text$="红包"]',
        },
      ],
    },
    {
      key: 31,
      name: '即将跳转',
      desc: '261105，添加IDS，移动抽奖，动态ID，增加小程序里的跳转，改匹配顺序，尽量从左往右，fastQuery=true',
      rules: [
        {
          fastQuery: true,
          actionCd: 500,
          resetMatch: 'match',
          forcedTime: 3000,
          anyMatches: [
            'TextView[text^="即将跳转到第三方网站"] <<n LinearLayout + LinearLayout > LinearLayout > Button[text="取消"][vid="mm_alert_cancel_btn"] + ImageView + Button[text="确认跳转" || text="允许"][vid="mm_alert_ok_btn"][clickable=true][visibleToUser=true]', //261104，即将跳转
            'TextView[text^="即将打开"] <<n LinearLayout + LinearLayout > LinearLayout > Button[text="取消"][vid="mm_alert_cancel_btn"] + ImageView + Button[text="允许"][vid="mm_alert_ok_btn"][clickable=true][visibleToUser=true]', //261105，即使打开
            'TextView[text^="即将离开微信"] <<n LinearLayout + LinearLayout > LinearLayout > Button[text="取消"][vid="mm_alert_cancel_btn"] + ImageView + Button[text="允许"][vid="mm_alert_ok_btn"][clickable=true][visibleToUser=true]', //261105，离开微信
            //'TextView[text^="即将跳转到第三方网站"] <<n LinearLayout + LinearLayout > LinearLayout > Button[text="取消"][vid="mm_alert_cancel_btn"] + ImageView + Button[text="允许"][vid="mm_alert_ok_btn"][clickable=true][visibleToUser=true]', //261104
            //'[text^="即将"] <<n  * + * >n [vid="mm_alert_cancel_btn"][text="取消"] +n [vid="mm_alert_ok_btn"][text="确认跳转" || text="允许"]',
            '[id="js_minipro_dialog_head"][text="即将打开小程序"] <<n * +n * > [id="js_minipro_dialog_ok"][text="允许"]',
            '[text="get_prize_title.dc05dc4a"] +n * > [text="立即前往"]',
            'Dialog [text*="即将打开第三方"] + * > [text="允许"]',
            'TextView[text$="申请"] <<n LinearLayout + TextView[text="你的昵称、头像"] + LinearLayout + LinearLayout > Button[text="取消"] + View + Button[text="允许"][clickable=true][visibleToUser=true]', //261206，弹窗，申请昵称和头像，允许
          ],
          activityIds: [
            'com.tencent.mm.plugin.webview.ui.tools.CustomSchemeEntryMMWebViewUI',
            //'com.tencent.mm.plugin.webview.ui.tools.MMWebViewUI',//261106，屏蔽，避免与第一个冲突
            'com.tencent.mm.framework.app.UIPageFragmentActivity',
            'com.tencent.mm.plugin.webview.stub.WebViewStubProxyUI',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandCheckWxaShortLinkUI',
            'com.tencent.mm.pluginsdk.ui.tools.AppChooserUI',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
        },
      ],
    },
    {
      key: 32,
      name: '弹窗，汉运动，券已发放结束，确定',
      desc: '261203，添加工行天津，饿了么定位提示，fastQuery=true',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          actionCd: 500,
          anyMatches: [
            'TextView[text="您还未绑定银行卡，请先绑定银行卡"] <<n LinearLayout + LinearLayout > LinearLayout > @Button[text="取消"][vid="mm_alert_cancel_btn"] + ImageView + Button[text="去绑定"][vid="mm_alert_ok_btn"]', //261203，弹窗，未绑定银行卡，取消
            'TextView[text="活动较为火爆，请稍后重试。"] <<n LinearLayout + LinearLayout > LinearLayout > Button[text="确定"][clickable=true][visibleToUser=true][vid="mm_alert_ok_btn"]', //261119，弹窗，工行天津，
            'TextView[text^="还未到领券时间"] <<n LinearLayout + LinearLayout Button[text="确定"][vid="mm_alert_ok_btn"][clickable=true][visibleToUser=true]',
            'TextView[text="活动火爆,请稍后再试"] <<n LinearLayout + LinearLayout Button[text="确定"][vid="mm_alert_ok_btn"][clickable=true][visibleToUser=true]',
            'TextView[text="您的请求过于频繁，请稍后再试！"] <<n LinearLayout + LinearLayout Button[text="确定"][vid="mm_alert_ok_btn"][clickable=true][visibleToUser=true]',
            'TextView[text="券已发放结束"] <<n LinearLayout + LinearLayout Button[text="确定"][vid="mm_alert_ok_btn"][clickable=true][visibleToUser=true]',
            'TextView[text*="获取您的位置信息"] <<n LinearLayout + LinearLayout > LinearLayout > @Button[text="暂不"][clickable=true][visibleToUser=true] + * + Button[text="去设置"][clickable=true][visibleToUser=true]',
          ],
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
        },
      ],
    },
    {
      key: 33,
      name: '粤工会，成功参与今日抽奖，确定',
      desc: '260810，fastQuery=true',
      rules: [
        {
          fastQuery: true,
          matches:
            'TextView[text="成功参与今日抽奖"] <<n LinearLayout + LinearLayout > LinearLayout > Button[vid="mm_alert_ok_btn"][text="确定"][clickable=true][visibleToUser=true]',
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
        },
      ],
    },
    {
      key: 34,
      name: '深工积分兑换，立即抢购',
      desc: '261023',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 300,
          forcedTime: 3000,
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          excludeMatches: [
            'TextView[text="确认支付"][visibleToUser=true]',
            'WebView > View > TextView[text^="总计："] + TextView[text="确认支付"][visibleToUser=true]',
            'View > View > TextView[text^="服务异常" || text="访问人数过多，请稍后再试" || text="商品已被秒完" || text="商品已售罄"] + TextView[text="我知道了"][visibleToUser=true]',
            'View > View > TextView[text="抢购订单排队中，请勿关闭页面。"][visibleToUser=true]',
            'View > View > TextView[text*="抢购订单排队中"][visibleToUser=true]',
          ],
          anyMatches: [
            'View > TextView[text="抢购成功消耗1000积分"] + TextView[text="抢购不成功不消耗积分"] + TextView[text="立即抢购"][visibleToUser=true]',
            'WebView > View > View > @TextView[text="立即抢购"][visibleToUser=true] - View > TextView[text="购买成功消耗200积分，不消耗抢购权益"] + TextView[text="仅限特定人群购买"]',
            'WebView > View > View > @TextView[text="立即抢购"][visibleToUser=true] - View > TextView[text="购买成功消耗200积分，不消耗抢购权益"]',
            'WebView > View > View > TextView[text="抢购成功消耗1000积分"] + TextView[text="抢购不成功不消耗积分"] + TextView[text="立即抢购"][visibleToUser=true]',
            'WebView > View > View > TextView[text="抢购成功消耗1000积分"] + TextView[text="抢购不成功不消耗积分"] + TextView[text="立即抢购"][clickable=false][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 35,
      name: '深工积分兑换，确认支付',
      desc: '261023，添加  1元购',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 500,
          order: -1,
          forcedTime: 3000,
          excludeMatches: [
            'View > View > TextView[text^="服务异常" || text="访问人数过多，请稍后再试" || text="商品已被秒完" || text="商品已售罄"] + TextView[text="我知道了"][visibleToUser=true]',
            'View > View > TextView[text="抢购订单排队中，请勿关闭页面。"][visibleToUser=true]',
            'View > View > TextView[text*="抢购订单排队中"][visibleToUser=true]',
          ],
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          anyMatches: [
            'WebView > View > TextView[text="总计：¥0"] + TextView[text="确认支付"][visibleToUser=true]',
            'WebView > View > TextView[text^="总计："] + TextView[text="确认支付"][visibleToUser=true]',
            'WebView > View > TextView[text="总计：¥0"] + TextView[text="确认支付"][clickable=false][visibleToUser=true]',
            'WebView > View > TextView[text^="总计："] + TextView[text="确认支付"][clickable=false][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 36,
      name: '深工积分兑换，人数过多，我知道了',
      desc: '261023',
      rules: [
        {
          resetMatch: 'match',
          order: -2,
          forcedTime: 3000,
          actionCd: 100,
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          anyMatches: [
            'View > View > TextView[text^="服务异常" || text="访问人数过多，请稍后再试"] + TextView[text="我知道了"][visibleToUser=true]',
            'View > View > TextView[text^="服务异常" || text="访问人数过多，请稍后再试"] + TextView[text="我知道了"][clickable=false][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 37,
      name: '深工周五秒杀，弹窗，商品已被秒完，返回',
      desc: '261001,action=back',
      rules: [
        {
          resetMatch: 'match',
          action: 'back',
          forcedTime: 3000,
          matches:
            'View > View > TextView[text="商品已被秒完" || text="商品已售罄"] + TextView[text="我知道了"][visibleToUser=true]',
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
        },
      ],
    },
    {
      key: 38,
      name: '广发小程序周五半价',
      desc: '261212，增加专享，跨年，布局有变，排除 收银台',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 300,
          excludeMatches: [
            'View > View > TextView + TextView[text="收银台"][visibleToUser=true]', //261212，排除 付款界面
            'View > TextView[text="已超限额"]', //261212，排除 已超限额
          ],
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          anyMatches: [
            'TextView[text^="（跨年大促）"  || text*="专享" || text^="周五5折"] <<n View + View > TextView[text="立即抢购" || text="抢购"][visibleToUser=true]', //261212，抢购
            '[text^="周五5折" || text^="（跨年大促）"] <<n * + * > [text="立即抢购" || text="抢购"][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 39,
      name: '屈臣氏42代50',
      desc: '251202，1立即抢购，2提交',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 300,
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          anyMatches: [
            '[text="42元购50元屈臣氏代金券"] < * +n * [text="提交"]',
            '[text="42元购50元屈臣氏代金券"] < * + * > [text="抢购"]',
          ],
        },
      ],
    },
    {
      key: 40,
      name: '工行武汉云网点打卡1.08元，',
      desc: '261126，添加 随州，荆州云网点',
      rules: [
        {
          resetMatch: 'match',
          //actionMaximum: 5,//提前点，次数调大，
          actionCd: 300,
          forcedTime: 3000,
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          anyMatches: [
            '@Button[text="活动未开始"][clickable=true][visibleToUser=true] <  View - View > View > TextView[text*="云网点"] + TextView[text="距本期开始:"] + TextView[text="00"] + TextView[text=":"] + TextView[text="00"] + TextView[text=":"] + TextView[text^="0"]', //261112，倒数10秒前就开始点击
            //'@Button[text="活动未开始"][clickable=true][visibleToUser=true] <  View - View > View > TextView[text*="云网点"] + TextView[text="距本期开始:"] + TextView[text="00"] + TextView[text=":"] + TextView[text="00"] + TextView[text=":"] + TextView[text^="0"] + TextView[text*="云网点打卡"]',//261112，倒数10秒前就开始点击
            'TextView[text*="云网点"] <n View <n View + View > Button[text="立即领取"][clickable=true][visibleToUser=true]', //通用写法，云网点活动
            '@Image[text=""][clickable=true][visibleToUser=true] < View < View < View + View[index=parent.childCount.minus(1)] > View > View > TextView[text="活动规则"] + TextView[text*="云网点" || text="活动名称：云网点体验有礼"]', //261113，咸宁云网点打卡，外面 立即领取 按钮
            //'[text="1.00元" || text="1.08元"] + [text*="云网点"] <<n * + * > Button[text*="立即领取"]',//261126，改通用
            //'[text="1.08元"] + [text="云网点打卡"] <<n * + * > Button[text*="立即领取"]',
          ],
        },
      ],
    },
    {
      key: 41,
      name: '湘约，1元微信立减金，立即领取',
      desc: '261108，添加 返回手机银行（工行），内蒙古',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          actionCd: 5000,
          forcedTime: 3000,
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          anyMatches: [
            'WebView[text*="湘约"] > View > View > TextView[text="￥1"] + TextView[text="微信立减金"] + View > TextView[text="立即领取"][clickable=true][visibleToUser=true]',
            'WebView[text*="内蒙古"] > View > View > TextView[text="￥1"] + TextView[text="微信立减金"] + View > TextView[text="立即领取"][clickable=true][visibleToUser=true]',
            'WebView > View > View > View > TextView[id="luckydrawBtn_2XVg3mEI"][clickable=true][visibleToUser=true]', //261106，工行宁波，数智感恩月，惠客暖心行
            'WebView > TextView[text="请您前往“微信-卡包”查看领券结果"] + Button[text="返回手机银行"][clickable=true][visibleToUser=true]', //261108，工行领取立减后 返回 手机银行
            'WebView > Button[text="返回手机银行"][clickable=true][visibleToUser=true]', //261108，工行领取立减后 返回 手机银行
          ],
        },
      ],
    },
    {
      key: 42,
      name: '弹窗，工行建行相关，X掉2，',
      desc: '261230，添加 活动未开始，我知道了，红色打卡，宁波，朴朴，动卡空间，内蒙工行，贵阳工行，工行余姚，湘约工行，贵州工行，已参加过',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 500,
          forcedTime: 5000,
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          anyMatches: [
            'WebView > View > TextView[text="立即签到"][clickable=false][visibleToUser=true]',
            'View > TextView[text="Blocked by Sentinel"] + View + TextView[clickable=true][visibleToUser=true]', //261113，弹窗，工行贵阳
            'View > View > @TextView[clickable=true][visibleToUser=true] - View[clickable=true][visibleToUser=true] > TextView[text="立即前往"]',
            'View > View > @TextView[text=""][clickable=true][visibleToUser=true] - View > TextView[text="前往甬城福利社"]', //261121，工行弹窗，宁波，还未到抽奖时间，X掉
            //'View > View > @TextView[text=""][clickable=true][visibleToUser=true] -2 View > View > TextView[text="很遗憾，您的抽奖次数已用完"]',//261121，工行弹窗，宁波，很遗憾，您的抽奖次数已用完，X掉
            'View > View > TextView[text="活动9:00开始"] + TextView[text="确定"][clickable=true][visibleToUser=true]',
            'View > View > TextView[text^="谢谢参与～"] +2 @TextView[clickable=true][visibleToUser=true] - View > View > Image[text="60e3f3550c78485a6857ba23"]', //261212，弹窗，谢谢参与，X掉，贵州马上有确幸
            'View > View > TextView[text^="活动未开始"] +2 @TextView[clickable=true][visibleToUser=true] - View >n Image[text="60e3f3550c78485a6857ba23"][clickable=true][visibleToUser=true]', //贵州工享有礼
            'View > View > TextView[text^="活动未开始"] + View > View > Image[text="60e3f3550c78485a6857ba23"][clickable=true][visibleToUser=true]', //261112，弹窗，贵阳工行马上有确幸，活动未开始
            'View > View > TextView[text="温馨提示"] + TextView[text="谢谢参与"] + TextView[text="确定"][clickable=true][visibleToUser=true]', //261212，弹窗，谢谢参与，确定
            'View > View > TextView[text^="谢谢参与"] +2 @TextView[text=""][clickable=true][visibleToUser=true] - View > View > Image[text="60e3f3550c78485a6857ba23"]', //261210，弹窗，谢谢参与，X掉
            'TextView[clickable=true][visibleToUser=true] - @TextView[clickable=true][visibleToUser=true] - View >n TextView[text="每天上午9:00开始"]',
            'View > View > TextView[text^="活动将于" && text$="开始"] + TextView[text="确定"][clickable=true][visibleToUser=true]',
            'View > TextView[text^="活动未开始" || text^="已参加过本次活动"] + View > View > Image[clickable=true][visibleToUser=true]',
            'View > View > @TextView[clickable=true][visibleToUser=true] - View[clickable=true][visibleToUser=true] - View > View > TextView[text="暂未开始"]', //261103，
            'View > View > @TextView[clickable=true][visibleToUser=true] - View > View >   Image[text="66c29cff8e9f4a2aaf3f1b67b944daac"]',
            'View > View > @TextView[clickable=true][visibleToUser=true] - View > View >   Image[text="2821aa8f32d5477d85db2a4a119d06cd"]',
            'View > @TextView[clickable=true][visibleToUser=true] - View > View > Image[text="ac327e12fc2c48ee92771714b590d29b"]',
            'View > View > @TextView[text=""][clickable=true][visibleToUser=true] - View > View > Image[text="3f3ab456f637404cab5f6ba7f35c906e"]', //261106，辽宁，红色网点打卡
            'TextView[text="系统繁忙，请稍后再试。"] <<n View + View > @View[clickable=false][visibleToUser=true] > TextView[text="确定"]',
            'View > View > @TextView[clickable=true][visibleToUser=true] -n View > View > TextView[text="恭喜您获得"]',
            'View > View > @TextView[text.length=0][clickable=true][visibleToUser=true] -n View > TextView[text^="请前往“奖品”查看并手动领取至支付宝账户"]',
            'TextView[text^="奖励已发送" || text$="可前往【我的奖品】查看提取"] < View +2 @TextView[clickable=true][visibleToUser=true] - View > TextView[text="立即使用"]',
            'View > View > TextView[text^="来晚啦"] + View + TextView[clickable=true][visibleToUser=true]',
            'View >  View > View > TextView[text="来晚了，奖励派完了"] + View + TextView[clickable=true][visibleToUser=true]',
            'TextView[text^="今日名额已尽" || text="今日名额已尽，明日九点开放。"] < View + View + TextView[clickable=true][visibleToUser=true]',
            'View > View > @Button[text="我知道了"][clickable=true][visibleToUser=true] - View > TextView[text^="名额已抢完" && text*="谢谢参与"]',
            'TextView[text^="今日额度已领完"]  <<n LinearLayout + LinearLayout >n Button[text="确定"][vid="mm_alert_ok_btn"][clickable=true][visibleToUser=true]',
            'View > TextView[text="该商品已售罄"] + TextView[text="我知道了"][clickable=true][visibleToUser=true]',
            'View > View > @TextView[clickable=true][visibleToUser=true] - TextView - View >n TextView[text^="当前奖池已领完"]',
            'View > View > TextView[text^="奖品已领完"] + TextView[text="确定"][clickable=true][visibleToUser=true]',
            'WebView[text^="湘约工行"] > View > View > View > View > @TextView[clickable=true][visibleToUser=true] - View > View > TextView[text="目前活动权益已领完"]',
            'View > View >  @TextView[clickable=true][visibleToUser=true] -n View >  TextView[text^="您的领取机会已用完"]',
            'View > View > @TextView[clickable=true][visibleToUser=true] - TextView - View >n TextView[text^="抽奖机会不足"]',
            'View > View > @TextView[clickable=true][visibleToUser=true] -n View >n TextView[text^="您已经参与过了"]',
            'View > View > @TextView[clickable=true][visibleToUser=true] -n View >n TextView[text^="您的抽奖次数不足"]',
            'View > View > @TextView[clickable=true][visibleToUser=true] -n View > TextView[text^="您已经参与过了" || text*="下次活动记得来参加呀"]',
            'View > View > @Button[text="我知道了"][clickable=true][visibleToUser=true] - View > TextView[text="您的月参与次数已达上限～"]', //261103
            'View > View > @TextView[clickable=true][visibleToUser=true] - TextView - View > TextView[text^="您的抽奖次数已用完"]', //261115，工行苏州，苏州有福
            'View > View > TextView[text="每人1次参与机会"] + TextView[text="确定"][clickable=true][visibleToUser=true]',
            'View > View > TextView[text="每人每月1次参与机会"] + TextView[text="确定"][clickable=true][visibleToUser=true]',
            'View > TextView[text="超过领取限制"] + View + TextView[clickable=true][visibleToUser=true]', //261114，弹窗，工行贵阳，马上有确幸，X掉
            'View > View > TextView[text^="您的抽奖次数已用完"] + View + TextView[text=""][clickable=true][visibleToUser=true]', //261114，工行，云网点打卡
            'TextView[text^="已参与"] < View +2 @TextView[clickable=true][visibleToUser=true] - View > TextView[text="确认"]',
            '@TextView[clickable=true][visibleToUser=true] - TextView[clickable=true][visibleToUser=true] - View >n  TextView[text^="已参与"]',
            'View > View > TextView[text="很遗憾，此次未中奖，感谢您的参与"] + TextView[text="确定"][clickable=true][visibleToUser=true]',
            'View > View[childCount=4] > @TextView[text=""][clickable=true][visibleToUser=true] - TextView - TextView - View > TextView', //261129，弹窗，未中奖，X掉
            'View > TextView[text="很遗憾未中奖" || text="感谢您的参与"] +n View > TextView[text="我知道了"][clickable=false][visibleToUser=true]',
            'View > View > TextView[text="谢谢参与～"] +2 @TextView[clickable=true][visibleToUser=true] -  View > Image[text="60e3f3550c78485a6857ba23"][clickable=true][visibleToUser=true]',
            'Dialog > TextView[text="领取成功"] +n Button[text="确定"][clickable=true][visibleToUser=true]',
            'View > View > @TextView[clickable=true][visibleToUser=true] -n View > TextView[text="谢谢参与"]',
            'Dialog > TextView[text="谢谢参与"] + TextView + @View[clickable=true][visibleToUser=true] > TextView[text.length=1]',
            'View > View > @TextView[clickable=true][visibleToUser=true] - View > TextView[text="立即前往"]', //谢谢参与
            'View > View > TextView[text="不同意"] + Button[text="同意并继续"][clickable=true][visibleToUser=true]', //261220，弹窗，同意并继续
            'WebView[text="建融家园 惠消费"] View > TextView[text="恭喜您"] + TextView[text^="恭喜您成功领取"] + View + View > Image[visibleToUser=true]', //261230，弹窗，成功领取，X掉
            'WebView[text="建融家园 惠消费"] >n View > TextView + TextView + TextView + Button[text="拒绝"] + Button[text="同意"][visibleToUser=true]', //261230，弹窗，温馨提示，同意
          ],
        },
      ],
    },
    {
      key: 43,
      name: '八闽有礼，关闭城市弹窗',
      desc: '261106，添加 辽宁',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 500,
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          anyMatches: [
            'WebView[text*="八闽有礼"] > View > View > View > View > View > @Image[clickable=true][visibleToUser=true][text="关闭"] + Image[text="地市详情"]',
          ],
        },
      ],
    },

    {
      key: 44,
      name: '工行浇水',
      desc: '270101，延时要考虑弹窗',
      rules: [
        {
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          actionMaximum: 3,
          resetMatch: 'match',
          forcedTime: 3000,
          anyMatches: [
            'View > View > View > Image[text="96107ccb175a4d8c874d5a319b2ee4903018575440"][clickable=true][visibleToUser=true]',
            'TextView[text="奖励派送中，稍后送达～"] <n View + View > Image[clickable=true][visibleToUser=true]',
            'TextView[text^="前往手机银行APP再浇一次"] <n  View + View > Image[clickable=true][visibleToUser=true]',
            'TextView[text^="解锁奖励" && text$="豆"] <n  View + View > Image[clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 45,
      name: '弹窗，红色火箭',
      desc: '261104',
      rules: [
        {
          resetMatch: 'match',
          matchDelay: 6000,
          forcedTime: 15000,
          actionCd: 800,
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          anyMatches: [
            //'View > View > @Image[clickable=false][visibleToUser=true] + View > TextView[text="恭喜您"] +n TextView[text="积分"] + TextView[text^="恭喜您获得" && text*="专属积分奖励"]', //红色火箭签到
            'View > View > TextView[text="恭喜您"] + * + TextView[text="微信红包"] +2 View > TextView[text="去领取"][clickable=false][visibleToUser=true]', //红色火箭，红包
            'View > View > TextView[text="您的活动奖励金额为:"] + TextView + View > @TextView[text.length=0][clickable=true][visibleToUser=true] + View > TextView[text^="恭喜您抽中红包！点击领取后，奖励将发放至微信零钱"]', //红色火箭，红包
          ],
        },
      ],
    },
    {
      key: 46,
      name: '阳光兑换外面',
      desc: 'D，251127，挑有库存的进',
      rules: [
        {
          resetMatch: 'match',
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          anyMatches: [
            '[text="stocked"] + [text$="借记卡"] + [text="微信立减金"] + *',
            '[text^="今日已领" && text!$="100%"] < * + [text$="借记卡"] + [text="微信立减金"] + *',
          ],
        },
      ],
    },
    {
      key: 47,
      name: '阳光兑换1，立即兑换',
      desc: '260919，',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 700,
          forcedTime: 3000,
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          excludeMatches:
            '[text="兑换确认"] +n * > [text="取消"] + [text="确认"]',
          anyMatches: [
            'WebView > View > View > View > TextView[text$="借记卡"] +n View > TextView[text="立即兑换"][clickable=false][visibleToUser=true]',
            '[text$="借记卡"] +n * > [text="立即兑换"]',
            'WebView >n View > TextView[text$="借记卡"] +n View > TextView[text="立即兑换"][clickable=false][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 48,
      name: '阳光兑换2，确认兑换',
      desc: '260919，',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 300,
          forcedTime: 3000,
          action: 'clickCenter',
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          matches: '[text="兑换确认"] +n * > [text="取消"] + [text="确认"]',
        },
      ],
    },
    {
      key: 49,
      name: '阳光兑换3，兑换完成与返回',
      desc: '261031，添加 排除 立减金兑换，微信立减金，微信金币兑换',
      rules: [
        {
          resetMatch: 'match',
          action: 'back',
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          excludeMatches: [
            'TextView[text="兑换成功"] < View + View > View > TextView[text="微信提现免费券"][visibleToUser=true]',
            'WebView[text="权益详情"] > View > View > TextView[text="权益信息"]',
            'View > TextView[text="权益信息"]',
            'WebView > View > TextView[text^="微信立减金" && text$="元"]',
          ],
          matches: ['[text="兑换成功"]'],
        },
      ],
    },
    {
      key: 50,
      name: '阳光兑换2，已兑完返回',
      desc: '251127，',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          matches: '[text="本周兑换次数已用完" || text="今日商品已兑完"]',
          action: 'back',
        },
      ],
    },
    {
      key: 51,
      name: '沪上阿姨一分购，勾选 我已阅读并同意',
      desc: '261012',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 1,
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          anyMatches: [
            'View >n @TextView[text="我已阅读并同意"][visibleToUser=true] + TextView[text^="《沪上阿姨"]',
            '*[childCount=8] >n @[text="我已阅读并同意"] + [text^="《沪上阿姨"]',
            '*[childCount=9] >n @[text.length=1] + [text="我已阅读并同意"] + [text^="《沪上阿姨"]',
          ],
        },
      ],
    },
    {
      key: 52,
      name: '沪上阿姨一分购，同意服务协议弹窗',
      desc: '261012',
      rules: [
        {
          resetMatch: 'match',
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          anyMatches: [
            'TextView[text="温馨提示" || text="请先阅读并同意“付费券包协议”"] <<n LinearLayout + LinearLayout >n Button[vid="mm_alert_cancel_btn"][text="不同意"] +n Button[vid="mm_alert_ok_btn"][text="同意协议"][clickable=true][visibleToUser=true]',
            '[vid="mm_alert_cancel_btn"][text="不同意"] +n [vid="mm_alert_ok_btn"][text="同意协议"]',
          ],
        },
      ],
    },
    {
      key: 53,
      name: '沪上阿姨一分购，同意服务协议后，立即购买',
      desc: '261012，依赖 沪上阿姨一分购，同意服务协议弹窗',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 100,
          preKeys: [51, 52],
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          anyMatches: [
            'View > View > Button[text="立即购买 ￥0.01"][clickable=true][visibleToUser=true]',
            'Button[text="立即购买 ￥0.01"][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 54,
      name: '弹窗，X掉1',
      desc: '261226，添加 红色火箭',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 750, //延长，避免深工误触
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          excludeMatches: [
            'View > View > View > TextView[text="抢购攻略"][visibleToUser=true]', //排除 深工抢券时外面误点
          ],
          anyMatches: [
            'View > Image + TextView[text^="本次兑换将消耗"] + TextView[text="取消"] + TextView[text="确定"][visibleToUser=true]', //261226，弹窗，红色火箭，确定
            'Button[text="查看详情"][clickable=true][visibleToUser=true] <<n View  + View > Button[text="关闭"][clickable=true][visibleToUser=true]', //261201，弹窗，工行浇水成功，X掉
            'View > View > View >  Image + TextView[text="今日不再提醒"] + TextView[text="前往领取"] + Image', //光大小程序弹窗
            'View > TextView[text*="恭喜你完成每日登录，获得" && text*="积分。"] - Image - @View[childCount=1][clickable=false][visibleToUser=true] > Image', //深工登陆弹窗，X掉
            '@Image[clickable=false][visibleToUser=true] < View + Image + TextView[text^="恭喜你完成"] + TextView[text="取消"] + TextView[text="查看积分"]', //完成每日登录，获得20积分，取消，查看积分
            '@Image[clickable=false][visibleToUser=true] < View -n TextView[text$="积分"] +n TextView[text="去查看"]',
            'View > View > TextView[text="恭喜你"] + TextView[text="抽中了"] + TextView + Image + TextView[text="去查看"] + View > Image[clickable=false][visibleToUser=true]', //261202，弹窗，恭喜你，抽中了，X掉
            'TextView[text="去领取"] < FrameLayout <n FrameLayout +2 FrameLayout > FrameLayout > TextView > ImageView[clickable=false][visibleToUser=true]', //恭喜你 抽中了 100积分，去领取，分享好友，一起抽大奖，X掉
            'View > View > TextView[text="恭喜你"] + TextView[text="抽中了"] +n View[index=parent.childCount.minus(1)] > Image[clickable=false][visibleToUser=true]', //261128，弹窗，恭喜你 抽中了 50积分，X掉
            'View > @Image[clickable=false][visibleToUser=true] - View > TextView[text="恭喜你"] + TextView[text="抽中了"]', //261125，弹窗，恭喜你 抽中了 50积分，X掉
            '[text="更多精彩"] + @* +n [text="女职工服务"] +n [text="阵地服务"]',
            'View > View > @Image[clickable=false][visibleToUser=true] + View > TextView[text="恭喜您"] +n TextView[text="积分"] + TextView[text^="恭喜您获得" && text*="专属积分奖励"]', //红色火箭签到，不用延时匹配
            'View > View > TextView[text="参与活动须知"] + TextView + TextView[text="我已阅读并同意"][visibleToUser=true]', //261124，弹窗，深工活动
            'View > View > TextView[text="抱歉，该团购已被删除或下架"] + View > TextView[text="返回"][visibleToUser=true]', //261124，弹窗，返回
            '@TextView[text.length=1][clickable=false][visibleToUser=true] < View[clickable=true]  < View  - View > View > TextView[text="差一点就中奖啦" ] + TextView[text="继续抽奖"]', //261124，弹窗，金知了社区抽奖，差一点就中奖啦，X掉
            'View > View > TextView[text="恭喜您"] + TextView[text^="恭喜您成功领取"] + View + View > Image[clickable=true][visibleToUser=true]', //261130，弹窗，建行建融领奖，X掉
          ],
        },
      ],
    },
    {
      key: 55,
      name: '请到广东过端午',
      desc: '260616',
      rules: [
        {
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          actionCd: 200,
          resetMatch: 'match',
          matches: [
            'View > Image[text="1NZmP5zb7wI"] + @View[clickable=true] > Image[text="1LBYVwKptxS"]',
            'WebView[text="2026请到广东过大年"] >n [text="1JkEZih3lfi"] + * > [text="1JkIoUfneDu"]', //同程抢旅游景区券
          ],
        },
      ],
    },
    {
      key: 56,
      name: '广州，乐享品质旅游 ，共赴美好山河',
      desc: '261010，排除 汉运动，提现券页面，五折演出券',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 100,
          excludeMatches: [
            'TextView[text*="提现券" || text="提现服务费折扣卡"]',
            'View > TextView[text*="金秋消费券"][visibleToUser=true]',
            'View > TextView[text*="体育消费券"][visibleToUser=true]',
            'View > TextView[text*="场馆券"][visibleToUser=true]',
            'View > TextView[text*="运动地图"][visibleToUser=true]',
          ],
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          matches: '[text="80"] <<n *[childCount=3] +2 *[visibleToUser=true]',
        },
      ],
    },
    {
      key: 57,
      name: '粤工会，同意协议',
      desc: '261230，添加 建行选择立减金种类',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 1,
          forcedTime: 3000,
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          anyMatches: [
            'View > TextView[text="选择微信立减金种类"] +n TextView[text="微信立减金"] + @View[clickable=true][visibleToUser=true] > TextView[text="借记卡专享"]', //261230，弹窗，选择 立减金种类，借记卡专享，限1次
            'WebView > View > View > @View[clickable=false][visibleToUser=true] + TextView[text="已阅读并同意"]',
          ],
        },
      ],
    },
    {
      key: 58,
      name: '粤工会，登陆',
      desc: '260916，',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 500,
          preKeys: [57],
          forcedTime: 3000,
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          anyMatches: [
            'WebView > TextView[text*="请先登录账号"] + TextView[text*="登录后可享受平台提供的服务"] +n View > Button[text="登录"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 59,
      name: '粤工会，参与抽奖',
      desc: '260928',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 5,
          actionCd: 1500,
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          anyMatches: [
            'View > @View[clickable=false][visibleToUser=true] > TextView[text="查看我的中奖记录 >"]',
            'View > View > View > @TextView[text="点击参与今日抽奖"][clickable=false][visibleToUser=true] + TextView[text="查看我的中奖记录 >"]',
          ],
        },
      ],
    },
    {
      key: 60,
      name: '粤工会滑块验证',
      desc: '260908',
      rules: [
        {
          action: 'swipe',
          actionMaximum: 1,
          matches:
            'View > TextView[text="滑动验证"] + TextView[text="关闭"] + @View > TextView + TextView[text.length=0]',
          swipeArg: {
            start: {
              x: 'left+60',
              y: 'top+height/2',
            },
            end: {
              x: 'right',
              y: 'top+height/2',
            },
            duration: 1000,
          },
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
        },
      ],
    },

    {
      key: 61,
      name: '瑞幸，一键换购，X掉',
      desc: '260810，添加 红色火箭兑换',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          excludeMatches: [
            'View > Image + TextView[text^="本次兑换将消耗"] + TextView[text="取消"] + TextView[text="确定"][visibleToUser=true]', //261226，排除 弹窗，确定
          ],
          anyMatches: [
            '@TextView[text="立即兑换"][visibleToUser=true] < View - View > View > TextView[text$="元红包"] + TextView + TextView[text="积分"]', //261226，红色火箭，立即兑换
            'View > View > View > TextView[text="一键换购"] + View[clickable=false][visibleToUser=true]',
          ],
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
        },
      ],
    },
    {
      key: 62,
      name: '腾讯理财通，领取奖励',
      desc: '260925,添加 大家盈，抢理财金，整合领取与返回，体验完成，',
      rules: [
        {
          resetMatch: 'match',
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          excludeMatches:
            'View > TextView[text^="晒出正收益" && text$="元理财金"] + TextView[text="详细规则"]',
          anyMatches: [
            'WebView @View[clickable=true][visibleToUser=true] > TextView[text^="最高" && text$="元理财金"] + TextView[text="领取理财金"]',
            '@View[clickable=true][visibleToUser=true] > View > View > Image[text="3ead67a7aa048b8658fe73f53b677f60"] +n TextView[text="抢"]',
            'WebView >n View > Button[text="领取奖励"][clickable=true][visibleToUser=true]',
            'View[childCount=2] > [text$="元理财金"] + *',
            'View[childCount=3] > * + [text$="元理财金"] + *',
            'View[childCount=3][clickable=true] > [text$="元理财金"] + *',
            'View > @View > TextView + TextView[text$="元理财金"] + TextView[clickable=true]',
            '[text^="成功领取奖励" || text="成功开始模拟"] <<n FrameLayout + * >n [desc="关闭bak"][childCount=1]',
            '[text^="成功领取奖励"] <<n FrameLayout + * >n [desc="关闭bak"]',
            'WebView [text="领取奖励bak"]',
          ],
        },
      ],
    },
    {
      key: 63,
      name: '腾讯理财通，领取奖励，同意服务协议',
      desc: 'D，260425，先禁用后续找出改余额',
      rules: [
        {
          resetMatch: 'match',
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          matches:
            '@[text="已悉知风险提示并同意"] + [desc="服务协议"] <n * + [text="领取至“理财通活期+”账户"]',
        },
      ],
    },
    {
      key: 64,
      name: '湖北电影消费券',
      desc: '260117',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 100,
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          anyMatches: [
            '[text="26年湖北消费券"] [text="¥ 10" || text="¥ 25"] +n * > [text="f34e522ba841ae9135fc77546faaf5f638005"]', //猫眼小程序
            'WebView[text="“惠影湖北 乐享生活”-湖北省惠民观影活动"] View[index=4 || index=6] @View[index=parent.childCount.minus(1)] > TextView[depth=29]', //湖北电影消费券淘票票小程序
          ],
        },
      ],
    },

    {
      key: 65,
      name: '月月刷未开始，最小化',
      desc: '261230，添加 获得立减金，立即参与，',
      rules: [
        {
          resetMatch: 'match',
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          anyMatches: [
            'TextView[text="该活动尚未开始"] + TextView[text="敬请期待"] <<n FrameLayout + ViewGroup >n ImageButton[desc="关闭"][clickable=true][visibleToUser=true]',
            'TextView[text="红包发放中"][visibleToUser=true] <<n FrameLayout + ViewGroup >n ImageButton[desc="关闭"][visibleToUser=true]', //261230，红包发放中，最小化
            'TextView[text^="刷" && text$="卡"] <n View + View > TextView[text="立即参与领奖励"][clickable=false][visibleToUser=true]',
            'TextView[text^="获得" && text*="元" && text$="立减金"] <<n View +3 View > Image[clickable=false][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 66,
      name: '北部湾立减金',
      desc: '260907，',
      rules: [
        {
          resetMatch: 'match',
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          anyMatches: [
            'WebView > View > View > TextView[text^=" 兑换成功！"] +  TextView[text="订单详情"][clickable=true][visibleToUser=true]',
            'View >  TextView[text=" 请确认是否领取到微信 "] +n TextView[text="确认"][clickable=true][visibleToUser=true]',
            'WebView > View > View > TextView[text="微信支付立减金"] +n Button[text=" 立即领取"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 67,
      name: '微信话费充值，第一步',
      desc: '260925，排除立即支付，添加 金币兑换后过期提醒我',
      rules: [
        {
          resetMatch: 'match',
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          excludeMatches: [
            'WebView > Button[text="立即支付"][clickable=true][visibleToUser=true] + Button[text="取消"]',
            'Button[text="立即支付"][clickable=true][visibleToUser=true] + Button[text="取消"]',
          ],
          anyMatches: [
            'WebView >  TextView[text*="联通" || text*="移动" || text*="电信"] + TextView[text$="0"]  + TextView[text$="元"] + @TextView[text="立即充值"][clickable=false][visibleToUser=true]',
            'WebView >  TextView[text*="联通" || text*="移动" || text*="电信"] + TextView[text$="0元"] + @TextView[text="立即充值"][clickable=false][visibleToUser=true] + TextView[text="更多推荐"]',
            'View > TextView[text="微信提现免费券"] +(3,4) TextView[text="过期提醒我"][clickable=false][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 68,
      name: '活动，签到',
      desc: '261009，限1次',
      rules: [
        {
          actionCd: 5000,
          actionMaximum: 1,
          resetMatch: 'match',
          matches:
            'TextView[text="活动专区"] +n View[clickable=false][visibleToUser=true] > @View[clickable=false][visibleToUser=true] > TextView[text="签到打卡"] + TextView[text="签到得积分"]',
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
        },
      ],
    },
    {
      key: 69,
      name: '弹窗，广发限购，X掉',
      desc: '261026，添加 广发限购，广发立减金立即领取，关闭',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          actionCd: 500,
          forcedTime: 3000,
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          anyMatches: [
            '@TextView[text.length=1][clickable=false][visibleToUser=true] < View +(3,5) View > TextView[text="数量最多可购0张"]',
            'View > View > TextView[text="广发银行微信立减金"] + TextView[text="满5.01减5.00"] + TextView[text="立即领取"][clickable=false][visibleToUser=true]',
            '@ImageButton[desc="关闭"][clickable=true][visibleToUser=true] <<n ViewGroup - FrameLayout >n View > View > TextView[text="广发银行微信立减金"] + TextView[text="满5.01减5.00"] + TextView[text="已领取"]',
          ],
        },
      ],
    },
    {
      key: 70,
      name: '金币抽提现券1',
      desc: '261201，添加第一步兑换',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          anyMatches: [
            'TextView[text="微信提现免费券"] <<n View + View > @View[clickable=false][visibleToUser=true] > Image + TextView + TextView[text="1金币兑换"]', //261201，
            'TextView[text="微信提现免费券"] <<n View + View > View > Image + TextView + TextView[text="1金币兑换"][clickable=false][visibleToUser=true]', //261123，微信提现券，金币兑换
            //'[text="微信提现免费券"] <<n * + * [text="1金币兑换"]',
            '[text="祝你每天好运气"] +3 * >2 [text="1金币抽提现券"]',
          ],
        },
      ],
    },
    {
      key: 71,
      name: '金币抽提现券2',
      desc: '',
      rules: [
        {
          resetMatch: 'match',
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          matches:
            '[text^="确认使用1金币"] + [text="取消"] + [text="使用1金币"]',
        },
      ],
    },
    {
      key: 72,
      name: '金币抽提现券，立即收下',
      desc: '260926，取消 关闭，兑换提示',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          anyMatches: [
            'TextView[text^="确认使用1金币"]  <<n  LinearLayout + LinearLayout >n Button[text="确认兑换"][vid="mm_alert_ok_btn"]',
            '[text="确认使用1金币兑换吗？"] <<n * + * >n [vid="mm_alert_ok_btn"][text="确认兑换"]',
            '[text="立即收下"] + @[text="今日24点前可领"]',
            'View > TextView[text="微信提现免费券"] +(3,4) TextView[text="过期提醒我"][clickable=false][visibleToUser=true]', //261108，从充值里移过来，
            '[text="已收下1"] + [text="7天后可再参与"] <<n * + * >n [desc="关闭-bak"] ',
          ],
        },
      ],
    },
    {
      key: 73,
      name: '光大小程序阳光抽奖',
      desc: '251224',
      rules: [
        {
          resetMatch: 'match',
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          anyMatches: [
            '[text^="消耗" && text$="阳光值参与抽奖？"] +n [text="取消"] + [id="onSureReward"][text="确定"]',
            '[text="谢谢您的参与"] +n [text="确定"]',
          ],
        },
      ],
    },
    {
      key: 74,
      name: '粟上皇，立即领取',
      desc: '261223',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 3,
          actionCd: 5000,
          anyMatches: [
            'View > View > Image + TextView[text="摇一摇 有优惠"]', //261223，摇一摇
            'View > View > TextView[text*="武汉" && text*="10元无门槛"] + TextView + Button[text="立即领取 "][clickable=true][visibleToUser=true]',
            'View > View > TextView[text*="武汉" && text*="10元无门槛"] + View > View > Button[text="立即领取 "][clickable=true][visibleToUser=true]',
          ],
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
        },
      ],
    },

    {
      key: 75,
      name: '瑞幸，更改优惠',
      desc: 'D，260810',
      rules: [
        {
          resetMatch: 'match',
          matches:
            'WebView > View > View > View > TextView[text="更改优惠"][clickable=false][visibleToUser=true]',
          actionMaximum: 1,
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
        },
      ],
    },
    {
      key: 76,
      name: '湖北SKP',
      desc: 'D，260406，中国银行信用卡湖北 公众号进去，立即支付，不能限制1次',
      rules: [
        {
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          anyMatches: [
            '@[text="file-WI7PoWjb8T"] + [text!="今日剩余名额：0名"]',
            //湖北SKP，确认支付，优先测试
            //order:-1,
            //actionCd:100,
            '[text="仅限中国银行信用卡支付"] + [text="dpyo8s1ulmfditgb8ejiv"] + [text="xmdaohehb7wx6hqcb8xft"]',
            //湖北SKP，火爆，刷新
            //actionCd:100,
            '[text="活动火爆，当前参与人数过多"] +n [text="刷 新"]',
          ],
          resetMatch: 'match',
          actionCd: 0,
        },
      ],
    },
    {
      key: 77,
      name: '先收集 完成，测试用',
      desc: 'D，备用',
      rules: [
        {
          //order: -1,
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          resetMatch: 'match',
          actionCd: 100,
          anyMatches: [
            'TextView[text="缴费成功"] < View + View > View > Button[text="完成"][clickable=true][visibleToUser=true]', //261121，缴费成功，完成
            'TextView[text="还款成功"] <<n View + View > View > Button[text="完成"][clickable=true][visibleToUser=true]', //261127，还款成功，完成
          ],
        },
      ],
    },
    {
      key: 78,
      name: '湖北SKP，火爆，刷新',
      desc: 'D，260102',
      rules: [
        {
          activityIds: [
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI0',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI1',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI2',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI3',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI4',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI00',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI01',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI02',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI03',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandUI04',
            'com.tencent.mm.plugin.appbrand.ui.AppBrandPluginUI',
          ],
          matches: '[text="活动火爆，当前参与人数过多"] +n [text="刷 新"]',
          resetMatch: 'match',
          actionCd: 100,
        },
      ],
    },
    {
      key: 79,
      name: '确定删除聊天记录，清空',
      desc: 'D，260221',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'com.tencent.mm.ui.SingleChatInfoUI',
          matches:
            '[text^="确定删除" && text*="聊天记录吗？"] <<n * + * [vid="mm_alert_ok_btn"]',
        },
      ],
    },
    {
      key: 80,
      name: '弹窗，不再关注 ，不再关注',
      desc: 'D，261108',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: [
            'com.tencent.mm.plugin.brandservice.ui.BrandServiceIndexUI',
            'com.tencent.mm.plugin.flutter.ui.MMFlutterViewActivity',
            'com.tencent.mm.plugin.profile.ui.ContactInfoUI',
          ],
          anyMatches: [
            'TextView[text^="不再关注" && text$="你将不再收到其下发的消息"] <<(4,7) LinearLayout + LinearLayout > LinearLayout > Button[text="不再关注"][vid="mm_alert_ok_btn"][clickable=true][visibleToUser=true]', //261108，弹窗，不再关注，不再关注
            'FrameLayout > ListView[childCount=1] > TextView[text="不再关注"][clickable=true][visibleToUser=true]', //261108，右键 不再关注
          ],
        },
      ],
    },
    {
      key: 81,
      name: '不再关注2，',
      desc: 'D，260220',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.tencent.mm.plugin.flutter.ui.MMFlutterViewActivity',
          matches: '[desc="关闭"] [desc="不再关注"]',
        },
      ],
    },
    {
      key: 82,
      name: '清空公众号聊天中的所有内容，清空',
      desc: '260220,[text="清空"]',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds:
            'com.tencent.mm.plugin.profile.ui.newbizinfo.NewBizInfoSettingUI',
          matches:
            '[text="将清空公众号聊天中的所有内容"] <<n * + * [vid="mm_alert_ok_btn"]',
        },
      ],
    },
    {
      key: 83,
      name: '自动登录该设备',
      desc: '261129',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          actionCd: 6000,
          actionMaximum: 1,
          activityIds: 'com.tencent.mm.plugin.webwx.ui.ExtDeviceWXLoginUI',
          anyMatches: [
            'RelativeLayout > TextView[text="登录 Windows 微信" || text="登录 Windows 电脑"] + CheckBox[desc="同步最近的消息"] + CheckBox[desc="自动登录该设备"] + LinearLayout > Button[text="登录"][clickable=true][visibleToUser=true]', //261129，desc有变
            'RelativeLayout > TextView[text="登录 Windows 微信"] + CheckBox[desc="同步最近的消息"] + CheckBox[desc="自动登录该设备"] + LinearLayout > Button[text="登录"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 84,
      name: '弹窗，折叠聊天的消息不再提醒，我知道了',
      desc: '261109',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          actionCd: 2000,
          activityIds: '.chatroom.ui.ChatroomInfoUI',
          matches:
            'LinearLayout > RelativeLayout > TextView[text="折叠聊天的消息不再提醒，可在聊天列表下滑找到「折叠的聊天」"] + * + Button[text="我知道了"][clickable=true][visibleToUser=true]', //261109，折叠聊天的消息不再提醒，我知道了
        },
      ],
    },
    {
      key: 85,
      name: '分享返回微信',
      desc: '',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'com.tencent.mm.ui.transmit.SendAppMessageWrapperUI',
          matches:
            '[vid="mm_alert_ok_btn"][text="留在微信"] -2 [text^="返回"][vid="mm_alert_cancel_btn"]',
        },
      ],
    },
    {
      key: 86,
      name: '弹窗，删除收藏内容，删除',
      desc: '慎开，261201',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: '.plugin.fav.ui.FavoriteIndexUI',
          matches:
            'TextView[text="删除后，该收藏的内容将无法恢复。"] <<n LinearLayout + LinearLayout > LinearLayout > Button[clickable=true][visibleToUser=true] + ImageView + Button[text="删除"][vid="mm_alert_ok_btn"][clickable=true][visibleToUser=true]', //261201，弹窗，删除收藏内容，删除
        },
      ],
    },
    {
      key: 87,
      name: '弹窗，申请使用 你的昵称、头像，允许',
      desc: '261209',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          actionCd: 2000,
          activityIds: '.plugin.webview.ui.tools.SDKOAuthUI',
          matches:
            '@Button[text="允许"][clickable=true][visibleToUser=true] < LinearLayout - RelativeLayout TextView[text="关闭"] + LinearLayout + TextView[text="你的昵称、头像"]',
        },
      ],
    },
    {
      key: 88,
      name: '弹窗，跳转 工行服务 小程序 ',
      desc: '261213',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: '.plugin.subapp.ui.gallery.GestureGalleryUI',
          matches:
            'TextView[text="保存图片"] <n LinearLayout < RecyclerView +n LinearLayout @LinearLayout[clickable=true][visibleToUser=true] TextView[text="工行服务"] + TextView[text="小程序码"]',
        },
      ],
    },
    {
      key: 89,
      name: '弹窗，放弃本次支付？放弃支付',
      desc: '261215',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: '.framework.app.UIPageFragmentActivity',
          matches:
            'TextView[text="放弃本次支付？"] <<n LinearLayout + LinearLayout > LinearLayout > @Button[text="放弃支付"][vid="mm_alert_cancel_btn"][visibleToUser=true] + ImageView + Button[text="继续支付"][vid="mm_alert_ok_btn"]',
        },
      ],
    },
    {
      key: 90,
      name: '需要获取你的地理位置，是',
      desc: 'D，261222，先不启用避免误杀',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'com.tencent.mm.plugin.webview.stub.WebViewStubTempUI',
          anyMatches: [
            '[text*="需要获取你的地理位置"] <<n * + * [vid="mm_alert_ok_btn"][text="是"]', //是
            '[text*="需要获取你的地理位置"] <<n * + * [vid="mm_alert_cancel_btn"][text="否"]', //否
          ],
        },
      ],
    },
  ],
});
