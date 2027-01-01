import { defineGkdApp } from '@gkd-kit/define';
export default defineGkdApp({
  id: 'com.bankcomm.Bankcomm',
  name: '交通银行',
  groups: [
    {
      key: 1,
      name: '弹窗，广告，X掉',
      desc: '261202，添加代理提醒',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          matchDelay: 1000,
          forcedTime: 3000,
          anyMatches: [
            'LinearLayout > ImageView[vid="popup_transfer_ad_image"] + TextView + LinearLayout > @TextView[text="取消"][vid="dialog_bottom_transfer_cancel"][clickable=true][visibleToUser=true] + TextView[text="去转账"][vid="dialog_bottom_transfer_confirm"]', //261202，弹窗，转账提示，取消
            '[vid="bcm_alert_dialog_content"] + * > [vid="dialog_bottom_confirm_cancel"][text="继续使用"]',
            'ViewGroup > ImageView[vid="popup_ad_image"] + ImageView[vid="popup_close"][clickable=true][visibleToUser=true]',
          ],
          activityIds: 'com.bankcomm.module.biz.home.MainActivity',
        },
      ],
    },
    {
      key: 2,
      name: '风评已过期',
      desc: '260223',
      rules: [
        {
          matches:
            '[vid="popup_busines_title"][text="您的风险测评已过期"] +n [vid="popup_business_ib_close"]',
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'com.bankcomm.module.biz.home.MainActivity',
        },
      ],
    },
    {
      key: 3,
      name: '弹窗，检测到您正在使用网络代理，继续使用',
      desc: '261203，添加付款完成，',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
          anyMatches: [
            'TextView[text^="检测到您正在使用网络代理"] < LinearLayout < ScrollView + LinearLayout > LinearLayout > @TextView[text="继续使用"][vid="dialog_bottom_confirm_cancel"][clickable=true][visibleToUser=true] + View + TextView[text="退出应用"][vid="dialog_bottom_confirm_ok"]',
            'TextView[text="付款结果"] < LinearLayout + LinearLayout > RelativeLayout > TextView[text="完成"][vid="web_text_right1"][clickable=true][visibleToUser=true]', //261203，付款完成
            '[vid="dialog_alert_title"][text="系统定位权限未开启"] +n * > [vid="dialog_bottom_confirm_cancel"][text="暂不提醒"]', //定位权限，来自规则46
          ],
        },
      ],
    },
    {
      key: 4,
      name: '最红星期五，立即购买',
      desc: '261205',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 100,
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
          anyMatches: [
            'WebView > View > View > View > View > Button[id="copy"][clickable=true][visibleToUser=true][text=" 立即购买"]',
            'View > View > Button[id="copy"][text=" 立即购买"][clickable=true][visibleToUser=true]',
            '@[id="copy"][text*="立即购买"] <<2 * - * [text="最红星期五"]',
            //备份规则，规则5
            //name: '达美乐50元代金券',
            //desc: '260403',
            //actionCd: 100,
            //activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
            //matches: '@View [text="达美乐50元代金券"]',
          ],
        },
      ],
    },
    {
      key: 5,
      name: '领券中心,智能推荐',
      desc: '261128，更新布局，想抢指定第几个就把第1个 +n 换成 加几，[clickable=true][visibleToUser=true]指定领第3个index=2',
      rules: [
        {
          actionMaximum: 2,
          actionCd: 300,
          resetMatch: 'match',
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
          anyMatches: [
            'View > View > TextView[text="智能推荐"] +n View > View > Image[text="立即领取"][clickable=true]', //261128，智能推荐
            //'Image[text="ACIM_20260428000123_20260428125008205"] <<n View + View > View[index=1 || index=2] >n Image[text="立即领取"]',
          ],
        },
      ],
    },
    {
      key: 6,
      name: '占位，领券中心,信用卡专享好券，刷卡金',
      desc: '261128，更新布局，想抢指定第几个就把第1个 +n 换成 加几，[clickable=true][visibleToUser=true]',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 200,
          order: -30,
          actionMaximum: 10,
          forcedTime: 2000,
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
          anyMatches: [
            'View > View > TextView[text="信用卡"] + TextView[text="刷卡金"] + View >  View > View > Image[text="立即领取"][clickable=true]', //261128，
            'View > View > TextView[text="信用卡"] + TextView[text="刷卡金"] +n View >  View > View > Image[text="立即领取"]', //261128
            'Image[text="ACIM_20260728000180_20260728174629048"] <<n View + View > View[index=0] Image[text="立即领取"][clickable=true]',
            'Image[text="ACIM_20260728000180_20260728174629048"] <<n View +n View > View[index=0] Image[text="立即领取"]',
          ],
        },
      ],
    },
    {
      key: 7,
      name: '领券中心,信用卡专享好券，还款红包',
      desc: '261217，更新布局，',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 200,
          order: -30,
          forcedTime: 2000,
          actionMaximum: 3,
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
          anyMatches: [
            'View > View > TextView[text="信用卡"] + TextView[text="专享好券"] + View >  View > View > Image[text="立即领取"]', //261217，
            'View > View > TextView[text="信用卡"] + TextView[text="专享好券"] + View >  View > View > Image[text="立即领取"][clickable=true]', //261128，布局有变，[clickable=true][visibleToUser=true]
            'View > View > TextView[text="信用卡"] + TextView[text="专享好券"] +n View >  View > View > Image[text="立即领取"]', //261128，布局有变，[clickable=true][visibleToUser=true]
            //'TextView[text="专享好券"] - TextView[text="信用卡"] < View + View > View > View > Image[text="立即领取"]',
            //'View > View > TextView[text="信用卡"] + TextView[text="专享好券"] + View > View > View > Image[text="立即领取"]',
            //'View > View > TextView[text="信用卡"] + TextView[text="专享好券"] + View >n Image[text="立即领取"]',
            //'Image[text="ACIM_20260728000180_20260728174629048"] <<n View + View > View[index=1] Image[text="立即领取"]',
          ],
        },
      ],
    },
    {
      key: 8,
      name: '领券中心，线上外卖 ，立即领取',
      desc: '261128',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 300,
          actionMaximum: 2,
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
          anyMatches: [
            'View > View > TextView[text="线上外卖"] + TextView[text="随心订"] +n View > View > Image[text="立即领取"][clickable=true]',
          ],
        },
      ],
    },
    {
      key: 9,
      name: '领券中心,领更多品牌商户券，',
      desc: '261128，更新布局，想抢指定第几个就把第1个 +n 换成 加几',
      rules: [
        {
          actionMaximum: 2,
          actionCd: 300,
          resetMatch: 'match',
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
          anyMatches: [
            'View > View > TextView[text="领更多"] + TextView[text="品牌商户券"] +n @View[clickable=true] > Image[text^="ACIM_2026"]', //261128，品牌商户券，去查看
            //'View > View > TextView[text="智能推荐"] +n View > View > Image[text="立即领取"][clickable=true]',
            //'View > View > TextView[text="智能推荐"] +n View >n Image[text="立即领取"][clickable=true]',
            //'Image[text="ACIM_20260729000087_20260729163354230"] < View +n TextView[clickable=true]',
          ],
        },
      ],
    },
    {
      key: 10,
      name: '领券中心,甄选购物',
      desc: '261128，更新布局，想抢指定第几个就把第1个 +n 换成 加几',
      rules: [
        {
          actionMaximum: 2,
          actionCd: 300,
          resetMatch: 'match',
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
          anyMatches: [
            'View > View > TextView[text="甄选购物"] +n View > View > Image[text="立即领取"][clickable=true]',
            'View > View > TextView[text="甄选购物"] +n View >n Image[text="立即领取"][clickable=true]',
            'Image[text="ACIM_20260608000049_20260608154424382"] <<n View + View > View[index=1 || index=2] Image[text="立即领取"]',
          ],
        },
      ],
    },
    {
      key: 11,
      name: '领券中心,优选美食',
      desc: '261128，更新布局，想抢指定第几个就把第1个 +n 换成 加几',
      rules: [
        {
          actionMaximum: 1,
          actionCd: 300,
          resetMatch: 'match',
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
          anyMatches: [
            'View > View > TextView[text="优选美食"] +n View > View > Image[text="立即领取"][clickable=true]',
            'View > View > TextView[text="优选美食"] +n View >n Image[text="立即领取"][clickable=true]',
            'Image[text="ACIM_20251219000112_20251219111501806"] <<n View + View > View[index=0 || index=2 || index=3] Image[text="立即领取"]',
          ],
        },
      ],
    },
    {
      key: 12,
      name: '领券中心，品质商超，扫一扫门店享优惠，暂时指定领第2张index=1',
      desc: '261128，更新布局，想抢指定第几个就把第1个 +n 换成 加几',
      rules: [
        {
          actionMaximum: 1,
          resetMatch: 'match',
          actionCd: 300,
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
          anyMatches: [
            'View > View > TextView[text="品质商超"] + TextView[text="扫一扫 门店享优惠"] +n View > View > Image[text="立即领取"][clickable=true]',
            'View > View > TextView[text="品质商超"] + TextView[text="扫一扫 门店享优惠"] +n View >n Image[text="立即领取"][clickable=true]',
            'Image[text="ACIM_20251027000174_20251027163532007"] <<n View + View > View[index=0 || index=2] [text="立即领取"]',
          ],
        },
      ],
    },
    {
      key: 13,
      name: '领券中心，郊游通勤 低碳出行，火车票-3，index=1',
      desc: '261128，更新布局',
      rules: [
        {
          actionMaximum: 1,
          resetMatch: 'match',
          actionCd: 300,
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
          anyMatches: [
            'View > View > TextView[text="郊游通勤"] + TextView[text="低碳出行"] +n View > View > Image[text="立即领取"][clickable=true]',
            'View > View > TextView[text="郊游通勤"] + TextView[text="低碳出行"] +n View >n Image[text="立即领取"][clickable=true]',
            'Image[text="ACIM_20260302000116_20260302113642643"] <<n View + View > View[index=1] Image[text="立即领取"]',
          ],
        },
      ],
    },
    {
      key: 14,
      name: '领券中心，校园洗衣',
      desc: '261128，更新布局',
      rules: [
        {
          actionMaximum: 1,
          resetMatch: 'match',
          action: 'clickCenter',
          actionCd: 300,
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
          anyMatches: [
            'View > View > TextView[text="校园洗衣"] + TextView[text="省时省力"] +n View > View > Image[text="立即领取"][clickable=true]',
            'View > View > TextView[text="校园洗衣"] + TextView[text="省时省力"] +n View >n Image[text="立即领取"][clickable=true]',
            'Image[text="ACIM_20260629000014_20260629103652681"] <<n View + View > View[index=0 || index=1] Image[text="立即领取"]',
          ],
        },
      ],
    },
    {
      key: 15,
      name: '领券中心，娱乐影音',
      desc: '261128，更新布局',
      rules: [
        {
          actionMaximum: 1,
          resetMatch: 'match',
          actionCd: 300,
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
          anyMatches: [
            'View > View > TextView[text="娱乐影音"] + View > View > View > Image[text="立即领取"][clickable=true]',
            'View > View > TextView[text="娱乐影音"] + View >n Image[text="立即领取"][clickable=true]',
            'Image[text="ACIM_20260206000011_20260206101205385"] <<n View + View > View[index=0 || index=1] Image[text="立即领取"]',
          ],
        },
      ],
    },
    {
      key: 16,
      name: '当前奖励已领完',
      desc: '261123',
      rules: [
        {
          action: 'back',
          anyMatches: [
            '[id="dialogInnerDiv"][text^="当前奖励已领完"]',
            //'[text="达美乐50元代金券"] <<n * + * [id="copy"][text="已售罄"]',//261123，达美乐售罄，返回
          ],
          resetMatch: 'match',
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
        },
      ],
    },
    {
      key: 17,
      name: '弹窗，人数太多，关闭',
      desc: '261204，增加当前奖励已领完，服务器在忙，上限，超时',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
          anyMatches: [
            'TextView[text^="用户未登录或已超时"] <<n View + View > @View[clickable=true][visibleToUser=true] > Button[text="确认"][clickable=true][visibleToUser=true]', //261204，弹窗，用户未登录或已超时，请先登录
            'TextView[text="用户未登录或已超时，请先登录 错误码：EBMB9901"] <<n View + View > @View[clickable=true][visibleToUser=true] > Button[text="确认"][clickable=true][visibleToUser=true]', //261204，弹窗，用户未登录或已超时，请先登录
            'TextView[id="dialogInnerDiv"][text*="当前奖励已领完"] < View < View + View > Button[text="关闭"][clickable=true][visibleToUser=true]',
            '[id="dialogInnerDiv"][text^="哎呀" || text^="人数太多" || text*="次数上限" || text^="服务器在忙" || text$="请稍后再试" ] <<n * + * > [text="关闭"]',
          ],
        },
      ],
    },
    {
      key: 18,
      name: '每月一次，爱优哔 立即领取',
      desc: '251206，',
      rules: [
        {
          matches: ['[text*="每日限量，10点更新库存"] + * > [text="立即领取"]'],
          resetMatch: 'match',
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
        },
      ],
    },
    {
      key: 19,
      name: '爱优哔已领完，返回',
      desc: '251206',
      rules: [
        {
          action: 'back',
          matches:
            '[text*="券每日限量，10点更新库存"] + * > [text="周期已领完"]',
          resetMatch: 'match',
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
        },
      ],
    },
    {
      key: 20,
      name: '碳星任务，点击签到',
      desc: '261011，添加 签到成功clickable=true',
      rules: [
        {
          action: 'clickCenter',
          actionCd: 500,
          forcedTime: 3000,
          anyMatches: [
            '[text="碳星任务"] [text="点击签到"]',
            '[text="+1"] + [text="点击签到"]',
            'Dialog > View > @Button[clickable=true][visibleToUser=true][text="我知道了"] + Button[text="赚更多能量"]',
            'View > View > TextView[text="恭喜您签到成功"] +n Image[text="我知道了"][clickable=true][visibleToUser=true]',
            'WebView > View > TextView[text^="您已完成该任务" || text*="欢迎继续浏览"] + @Image[text="取消"][visibleToUser=true] + Image[text="继续浏览"]',
            'View > TextView[text="您已完成该任务，欢迎继续浏览"] + Image[text="取消"][clickable=true][visibleToUser=true]',
          ],
          actionMaximum: 33,
          resetMatch: 'match',
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
        },
      ],
    },
    {
      key: 21,
      name: '碳星任务，去完成，',
      desc: '270101，多行规则改用anyMatches测试，添加每周在线互动',
      rules: [
        {
          anyMatches: [
            'TextView[text="线上查社保"] +3 TextView[text="去完成"][visibleToUser=true]', //270101，线上查社保，去完成
            'TextView[text^="浏览" || text^="访问" || text^="查看"] +2 TextView[text="去完成"][visibleToUser=true]',
            'TextView[text^="浏览" || text^="访问" || text^="查看"][text*="超过" && text$="秒"] +2 TextView[text="去完成"][visibleToUser=true]',
            'TextView[text^="浏览" || text^="访问" || text^="查看"] <n View +2 TextView[text="去完成"][visibleToUser=true]',
            'TextView[text^="浏览" || text^="访问" || text^="查看"][text*="超过" && text$="秒"] <n View +2 TextView[text="去完成"][visibleToUser=true]',
          ],
          resetMatch: 'match',
          actionCd: 9000,
          actionDelay: 1500,
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
        },
      ],
    },
    {
      key: 22,
      name: '感谢订阅，知道了',
      desc: '261217，添加 安全盾',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
          anyMatches: [
            'TextView[text="系统正忙，请稍后再试。"] <n View[id="dialogOuterDiv"] < View  + View > Button[text="返回"][clickable=true][visibleToUser=true]', //261201，弹窗，系统正忙，请稍后再试。，返回
            'TextView[text="您确定要取消订阅吗？"] <n View[id="dialogOuterDiv"] < View  + View > Button[text="再考虑下"][clickable=true][visibleToUser=true] + Button[text="确认取消"][clickable=true][visibleToUser=true]', ////261201，弹窗，取消订阅
            'TextView - TextView < View[id="dialogOuterDiv"] < View  + View > @Button[text="再考虑下"][clickable=true][visibleToUser=true] + Button[text="立即成为交易明星"][clickable=true][visibleToUser=true]', //261201，弹窗，成为交易明星，再考虑下
            'Dialog > View > @View[clickable=true] > Button[text="稍后再说"][clickable=true][visibleToUser=true]', //261217，弹窗，稍后再说，前往安装，新布局
            'View > View > @Button[text="稍后再说"][clickable=true][visibleToUser=true] + Button[text="前往安装"]',
            '[text="感谢您的订阅"] <<n * + * > [text="知道了"]',
            'TextView[text*="订阅"] <n View < View + View > @Button[clickable=true][visibleToUser=true][text="知道了"] + Button[text="去查看"]',
          ],
        },
      ],
    },
    {
      key: 23,
      name: '分享到微信好友',
      desc: '260601',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 1,
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
          matches: '@[text="微信好友"] + [text="朋友圈"]',
        },
      ],
    },
    {
      key: 24,
      name: '直接抽奖大转盘，去完成',
      desc: '261204',
      rules: [
        {
          resetMatch: 'app',
          actionMaximum: 1,
          actionCd: 12000,
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
          anyMatches: [
            'View > View > View + TextView[text="1次抽奖机会"] + View > Image[text="去完成"][clickable=true][visibleToUser=true]', //261114，直播间抽奖大转盘，去完成
            'WebView > View > View > View > View > TextView[text="1次抽奖机会"] + View > Image[text="去完成"]',
          ],
        },
      ],
    },
    {
      key: 25,
      name: '直播抽奖大转盘，任务完成，立即领取',
      desc: '261114',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 1,
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
          anyMatches: [
            'View > View > View + TextView[text="1次抽奖机会"] + View > Image[text="去领奖"][clickable=true][visibleToUser=true]', //261114，直播间抽奖大转盘，去领奖
            'WebView > View > View > View > View > TextView[text="1次抽奖机会"] + View > Image[text="去领奖"]',
          ],
        },
      ],
    },
    {
      key: 26,
      name: '弹窗，直播抽奖大转盘，抽奖弹窗',
      desc: '260624',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
          matches:
            'View > View > View > View[childCount=4] > TextView[text="恭喜获得"] + TextView[text="1次抽奖机会"] + Image + Image',
        },
      ],
    },
    {
      key: 27,
      name: '直播抽奖大转盘，任务完成，抽奖',
      desc: '261114',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
          anyMatches: [
            'View > Image + View + TextView[text="1次"] + TextView[text=""][clickable=true][visibleToUser=true]', //261114，直播间抽奖大转盘，抽奖
            'WebView[text="交通银行"] > View > View > View > View > View > TextView[text="1次"] + TextView[clickable=false][visibleToUser=true][text.length=0]',
          ],
        },
      ],
    },
    {
      key: 28,
      name: '恭喜中奖了',
      desc: '260927',
      rules: [
        {
          resetMatch: 'match',
          matches: ['[text^="恭喜"] + TextView + Image + *'],
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
        },
      ],
    },
    {
      key: 29,
      name: '抽奖弹窗，关闭',
      desc: '260922',
      rules: [
        {
          anyMatches: [
            'View > @Image[index=parent.childCount.minus(1)][clickable=true][visibleToUser=true] -n View > TextView[text="恭喜获得"]',
            '[text="恭喜获得"] +n Image[clickable=true][index=parent.childCount.minus(1)]',
          ],
          resetMatch: 'match',
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
        },
      ],
    },
    {
      key: 30,
      name: '终止心愿',
      desc: '251201，整合终止和确认过程，关注任务',
      rules: [
        {
          anyMatches: [
            '@[text="知道了"] + [text="去查看"]',
            '[text="终止心愿"] <<n * + * > [text="确认"]',
            '[text="暂停心愿"] + [text="终止心愿"]',
          ],

          actionMaximum: 2,
          resetMatch: 'match',
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
        },
      ],
    },
    {
      key: 31,
      name: '惠民贷广告',
      desc: '',
      rules: [
        {
          matches: ['* + [text="您的申请尚未完成"] +3 * > [text="退出申请"]'],
          resetMatch: 'app',
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
        },
      ],
    },
    {
      key: 32,
      name: '删除优惠券，确认',
      desc: '261130',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
          anyMatches: [
            'TextView[text="删除优惠券"] < View < View + View > @View[clickable=true][visibleToUser=true] >  Button[text="确认"][clickable=true][visibleToUser=true]', //261130，弹窗，删除优惠券，确认，布局有变
            'TextView[text="删除优惠券"] < View + View > Button[text="确认"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 33,
      name: '基金理财操作，第1步，阅读资料',
      desc: '260721',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 1,
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
          matches:
            'Dialog > Button[clickable=true][visibleToUser=true][text="我已阅读并同意"]',
        },
      ],
    },
    {
      key: 34,
      name: '基金理财操作，第2步，风险提示声明，一键输入',
      desc: '260721',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
          matches:
            'View > EditText[text.length=0] + View > View > Button[clickable=true][visibleToUser=true][text="一键输入"]',
        },
      ],
    },
    {
      key: 35,
      name: '基金理财操作，第2步，风险提示声明，一键输入，确认',
      desc: '261124',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
          excludeMatches: [
            'LinearLayout[desc="交通银行安全键盘"]', //如果有哪个下一步有冲突，加排除
          ],
          anyMatches: [
            'EditText[text.length>0] < View + Button[clickable=true][visibleToUser=true][text="确认"]',
            'View - EditText[text.length>0] < View + View > Button[text="下一步"][clickable=true][visibleToUser=true]', //261124，理财，一键输入风险声明，下一步
          ],
        },
      ],
    },
    {
      key: 36,
      name: '理财+，购买，本人已在购买前仔细阅读并同意',
      desc: '260920',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 1,
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
          matches:
            'WebView[text="购买"] > View > @TextView[text="未勾选我已阅读并同意多选框"][clickable=true][visibleToUser=true] + View > TextView[text="本人已在购买前仔细阅读并同意 "]',
        },
      ],
    },
    {
      key: 37,
      name: '理财+，购买，已勾选我已阅读并同意多选框，下一步',
      desc: '261208，添加 理财已阅读并同意，我已阅读',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
          excludeMatches: [
            'Dialog > Button[text^="我已阅读并同意协议"][clickable=true][visibleToUser=true]', //261208，排除 我已阅读并同意协议
          ],
          anyMatches: [
            'WebView[text="购买"] > View > TextView[text="已勾选我已阅读并同意多选框"][visibleToUser=true] +n View > Button[text="下一步"][clickable=true][visibleToUser=true]',
            'WebView[text="购买"] > View > View > TextView[text="已勾选我已阅读并同意多选框"][visibleToUser=true] +n View > Button[text="下一步"][clickable=true][visibleToUser=true]',
            'Dialog > @Button[text="我已阅读"][clickable=true][visibleToUser=true] -n View > TextView[text="活动细则"]',
            'TextView[text="本人已阅读风险揭示，愿意承担投资风险"] <<n ViewGroup + LinearLayout > TextView[text="不同意"] + TextView[text="已阅读并同意"][vid="tv_bottom_btn_positive"][clickable=true][visibleToUser=true]', //261124，弹窗，理财，已阅读并同意
          ],
        },
      ],
    },
    {
      key: 38,
      name: '赎回份额，全部',
      desc: '260921',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 1,
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
          matches:
            'View > TextView[text="赎回份额"] +n ListView > @View[clickable=true][visibleToUser=true] > TextView[text="全部"]',
        },
      ],
    },
    {
      key: 39,
      name: '周五最红半价，必胜客，已售罄',
      desc: '260807',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 600,
          action: 'back',
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
          matches:
            'TextView[text*="必胜客"] <n View + View > View > Button[id="copy"][text="已售罄"]',
        },
      ],
    },
    {
      key: 40,
      name: '弹窗，通讯异常，关闭',
      desc: '260928，测试 关闭 或 返回',
      rules: [
        {
          resetMatch: 'match',
          action: 'back',
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
          matches:
            'TextView[text^="通讯异常"] < View[id="dialogOuterDiv"] < View + View > Button[text="关闭"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 41,
      name: '弹窗，获得成为交易明星的资格，再考虑下',
      desc: '261101',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
          matches:
            'View > View + View > @Button[text="再考虑下"][clickable=true][visibleToUser=true] + Button[text="立即成为交易明星"]',
        },
      ],
    },
    {
      key: 42,
      name: '生活缴费，勾选 我已阅读并同意',
      desc: '261223，添加 我已阅读并同意协议',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 3000,
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
          anyMatches: [
            'Dialog > @Button[text="退出"][clickable=true][visibleToUser=true] + TextView + TextView[text="撤销成功"]', //261208，弹窗，撤销成功，退出
            'Dialog > TextView[text^="本人已阅读并知悉"] + View > Button[text="不同意"] + Button[text="已阅读并知悉"][clickable=true][visibleToUser=true]', //261208，弹窗，本人已阅读并知悉，已阅读并同意
            'Dialog > Button[text="我已阅读并同意协议"][clickable=true][visibleToUser=true]', //261208，弹窗，我已阅读并同意协议
            'WebView[text="缴费信息"] > View > TextView[text="未勾选我已阅读并同意多选框"][clickable=true][visibleToUser=true]', //261109，生活缴费，勾选同意
            'View > View > @CheckBox[text="我已阅读"][checked=false][visibleToUser=true][clickable=true] + TextView', //261223，勾选同意
          ],
        },
      ],
    },
    {
      key: 43,
      name: '弹窗，付款详情，选择 今天到期 的券',
      desc: '261221，',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 5000,
          actionMaximum: 1,
          activityIds: 'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
          anyMatches: [
            'View > @View[childCount=2][visibleToUser=true][clickable=true] > TextView + TextView[text="今天到期"]', //261206，弹窗，选今天到期的
            'TextView[text="推荐使用"] <n View[clickable=true][visibleToUser=true] + @View[clickable=true][visibleToUser=true] > TextView[text*="天后到期"]', //261217，对于推荐和几天后到期的，优先选到期的
            'WebView[text="付款详情"] > Dialog > View > @View[childCount=2][visibleToUser=true][clickable=true] > TextView + TextView[text="今天到期"]', //261206，弹窗，选今天到期的
            'WebView[text="付款详情"] > Dialog > View > @View[clickable=true][visibleToUser=true] > TextView[text="今天到期"]',
          ],
        },
      ],
    },
    {
      key: 44,
      name: '浏览任务完成，返回',
      desc: '261107，添加新布局，添加权限弹窗，直播间ids',
      rules: [
        {
          action: 'back',
          resetMatch: 'match',
          actionCd: 8000,
          forcedTime: 12000,
          activityIds: [
            'com.bankcomm.module.biz.bcmvideo.BCMVerticalVideoActivity',
            'com.bankcomm.module.biz.webcontainer.BCMHtml5Activity',
          ],
          anyMatches: [
            //'[id="android:id/message"][text*="权限"] <<n * + [id="android:id/buttonPanel"] [id="android:id/button2"][text="否"] + [id="android:id/button1"][text="是"]',
            'View > Image[text="gthEFTB6uRQ36UPWtwD"][clickable=true][visibleToUser=true] + Image[text="uYGtPZQreNFJUHiJFsH0akOlpQOFendaucAAAAASUVORK5CYII="]',
            'View > Image[text="gthEFTB6uRQ36UPWtwD"][visibleToUser=true]',
            'View > Image[text="countdown-fulfilled-bg.f65a2ea"][visibleToUser=true] + Image',
            'View > Image[text="countdown-fulfilled-bg.f65a2ea"][visibleToUser=true]',
            '[text="Pyi3KQBzgJA1F+Xm7MrWYA0HQqTcq4GrAAAAAASUVORK5CYII="]',
          ],
        },
      ],
    },
    {
      key: 45,
      name: '直播间限时福袋',
      desc: '261108',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 1,
          actionCd: 30000,
          activityIds:
            'com.bankcomm.module.biz.bcmvideo.BCMVerticalVideoActivity',
          anyMatches: [
            'WebView[text="视频直播"] > View > View > View > Image[text="333_1793956497689"][clickable=true][visibleToUser=true]', //261108，直播间福袋
            'WebView > View > View > @View[clickable=false][visibleToUser=true] > Image[text="0MrX0eS4YNgAAAABJRU5ErkJggg=="] + Image[text^="fudai"]',
          ],
        },
      ],
    },
    {
      key: 46,
      name: '弹窗，开启视频悬浮窗权限，否',
      desc: '261204',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds:
            'com.bankcomm.module.biz.bcmvideo.BCMVerticalVideoActivity',
          anyMatches: [
            'TextView[text^="开启视频悬浮窗权限"][id="android:id/message"] <2 LinearLayout < ScrollView < FrameLayout + ScrollView > LinearLayout > @Button[text="否"][id="android:id/button2"] + Button[text="是"][id="android:id/button1"]',
          ],
        },
      ],
    },

    {
      key: 47,
      name: '领券中心，1分购，外面等',
      desc: '2600508，可以指定抢什么券，朴朴，移动，联通，美团，闪购，',
      rules: [
        {
          resetMatch: 'app',
          actionCd: 0,
          actionMaximum: 1,
          activityIds: 'com.unionpay.cordova.UPActivityWeb',
          matches:
            '@*[clickable=true] [text*="移动"] +n * [text="0."] + [text="01"] + * > [text="立即抢购"]',
        },
      ],
    },
    {
      key: 48,
      name: '领券中心，1分购，里面等，立即抢购',
      desc: '260508',
      rules: [
        {
          resetMatch: 'match',
          actionMaximum: 2,
          activityIds: 'com.unionpay.cordova.UPActivityWeb',
          matches: '[text="￥ 0.01"] + [text="预估到手价"] + [text="立即抢购"]',
        },
      ],
    },
    {
      key: 49,
      name: '领券中心，1分购，达到限购次数，返回',
      desc: '260327',
      rules: [
        {
          action: 'back',
          matches:
            '[text="￥ 0.01"] + [text="预估到手价"] + [text^="达到限购次数" || text="已抢光"]',
          resetMatch: 'match',
          activityIds: 'com.unionpay.cordova.UPActivityWeb',
        },
      ],
    },
    {
      key: 50,
      name: '领券中心，1分购，里面等2',
      desc: '260608，不分品种，无actionMaximum限制',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.unionpay.cordova.UPActivityWeb',
          matches:
            'View > TextView[text="￥ 0.01"] + TextView[text="预估到手价"] + TextView[text="立即抢购"]',
        },
      ],
    },
    {
      key: 51,
      name: '系统定位权限未开启,暂不开启',
      desc: '251207',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          matches:
            '[vid="dialog_alert_title"][text="系统定位权限未开启"] +n * > [vid="dialog_bottom_confirm_cancel"][text="暂不提醒"]',
          activityIds:
            'com.bankcomm.module.biz.tinyapp.activity.TinyAppHtml5Activity',
        },
      ],
    },
  ],
});
