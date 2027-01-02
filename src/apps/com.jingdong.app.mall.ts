import { defineGkdApp } from '@gkd-kit/define';
export default defineGkdApp({
  id: 'com.jingdong.app.mall',
  name: '京东',
  groups: [
    {
      key: 1,
      name: '签到领豆',
      desc: '260829',
      rules: [
        {
          matchDelay: 1000,
          actionMaximum: 3,
          forcedTime: 3000,
          resetMatch: 'match',
          activityIds: 'com.jd.lib.ttt.page.TTTMultiPageActivity',
          anyMatches: [
            'View > [id="homeSignButton"] > TextView[text="签到领京豆"]',
            'View > View[id="signView_main_portal"] > View[text*="京豆"]',
            '[id="homeSignButton"] > [text="签到领豆"]',
            '[id="SignButton"][childCount=1]',
          ],
        },
      ],
    },
    {
      key: 2,
      name: '黑五预约',
      desc: '261212，添加 弹窗，惊喜红包，',
      rules: [
        {
          anyMatches: [
            'View > @Image[clickable=true][visibleToUser=true] - View > TextView[text="提醒我抢购"]', //261212，弹窗，提醒我抢购，X掉
            'View > View > @TextView[text=""][clickable=true][visibleToUser=true] - View > TextView[text$=" 到期"] - View > View > TextView[text="无门槛"]', //261204，弹窗，惊喜红包， X掉
            'Image -2 * > [text="提醒我抢购)"]',
          ],
          resetMatch: 'match',
          forcedTime: 3000,
          action: 'clickCenter',
          activityIds: ['com.jd.lib.ttt.page.TTTMultiPageActivity'],
        },
      ],
    },
    {
      key: 3,
      name: '黑五鸡蛋',
      desc: '261211，需要注意每期标题和价格',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 150,
          activityIds: 'com.jd.lib.ttt.page.TTTMultiPageActivity',
          anyMatches: [
            'View > View > @TextView[text="领券抢" || text="领券抢购"][clickable=true][visibleToUser=true] - View > View > TextView[text*="15枚"]', //261211，新布局
            'View > TextView[text*="蛋" && text*="15"] + TextView + TextView + View + View > TextView[text="领券抢" || text="领券抢购"][clickable=true][visibleToUser=true]', //261204，8：30抢购
            'View > @TextView[text="领券抢购"][clickable=true][visibleToUser=true] - View > View > TextView[text="¥"] + TextView + TextView[text$="15枚"]', //261204，领券抢够
            '@TextView[text="领券抢"][clickable=true][visibleToUser=true] - View > TextView[text^="15" && text*="蛋"] + TextView[text^="券后" && text*=".90"]', //261113，抢蛋
            '@TextView[text="领券抢"][clickable=true][visibleToUser=true] - View > TextView[text="15枚鲜蛋"] + TextView[text^="券后"]',
            'TextView[text^="券后¥"] - TextView[text*="蛋"] - TextView < View + TextView[text="领券抢"][clickable=true][visibleToUser=true]',
            'View > TextView[text*="蛋" && text*="15"] +3  TextView[text="领券抢"][clickable=true][visibleToUser=true]', //261124
          ],
        },
      ],
    },
    {
      key: 4,
      name: '黑五纸巾',
      desc: '261211，需要注意每期标题和价格，D',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 150,
          activityIds: 'com.jd.lib.ttt.page.TTTMultiPageActivity',
          anyMatches: [
            'View > View > @TextView[text="领券抢" || text="领券抢购"][clickable=true][visibleToUser=true] - View > View > TextView[text*="12卷"]', //261211，新布局
            'View > TextView[text*="纸" && text*="12"] + TextView + TextView + View + View > TextView[text="领券抢" || text="领券抢购"][clickable=true][visibleToUser=true]', //261204，8：30抢购
            'View > @TextView[text="领券抢购"][clickable=true][visibleToUser=true] - View > View > TextView[text="¥"] + TextView + TextView[text$="12卷"]', //261204，领券抢够
            '@TextView[text="领券抢"][clickable=true][visibleToUser=true] - View > TextView[text^="12" && text*="纸"] + TextView[text^="券后" && text*=".90"]', //261113，抢纸
            '@TextView[text="领券抢"][clickable=true][visibleToUser=true] - View > TextView[text="12卷纸"] + TextView[text^="券后"]',
            'TextView[text^="券后¥"] - TextView[text*="卷纸"] - TextView < View + TextView[text="领券抢"][clickable=true][visibleToUser=true]',
            'View > TextView[text*="纸" && text*="12"] +3  TextView[text="领券抢"][clickable=true][visibleToUser=true]',
          ],
        },
      ],
    },
    {
      key: 5,
      name: '黑五秒杀鸡蛋，误点弹窗，X掉',
      desc: '270102',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          activityIds: 'com.jd.lib.ttt.page.TTTMultiPageActivity',
          anyMatches: [
            'View > View > TextView[text="15枚鲜蛋"] +n TextView[text="我再想想"] + TextView[text="就这个"][visibleToUser=true]', //270102，弹窗，就这个
            'TextView[text="提醒我抢购"] < View + TextView[text^="设置提醒后"] + Image[clickable=true][visibleToUser=true]',
            'TextView - @TextView[clickable=true][visibleToUser=true] - View > TextView[text="黑五价"] -n View > View + TextView[text="1/8"]',
            '@TextView - View > [text="¥"] + [text="4.90"] + [text="黑五价"]',
            'View[childCount=2] > View[childCount=3] > View[childCount=7] + @TextView[clickable=true] + TextView',
          ],
        },
      ],
    },
    {
      key: 6,
      name: '弹窗，惊喜降临，X掉',
      desc: '261225',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.jd.lib.ttt.page.TTTMultiPageActivity',
          anyMatches: [
            'Dialog[text="下单限时加赠"] > Button[text="关闭"][clickable=true][visibleToUser=true]', //261225，弹窗，下单限时加赠，关闭
            'ViewGroup > TextView[text="开心收下"] + @FrameLayout[clickable=true][visibleToUser=true] > ImageView[desc="关闭"]',
            'FrameLayout > ViewGroup > @FrameLayout[clickable=true][visibleToUser=true] > ImageView[desc="关闭"]', //26115，弹窗，恭喜获得惊喜好券
            'Dialog[text!=""] > Button[text="关闭"][clickable=true][visibleToUser=true]', //261225，弹窗，关闭
            'Dialog > Button[text="关闭"][clickable=true][visibleToUser=true]', //261225，弹窗，关闭
          ],
        },
      ],
    },
    {
      key: 7,
      name: '下单后抽奖',
      desc: '',
      rules: [
        {
          anyMatches: [
            'ViewGroup > ViewGroup > ImageView[text="立即抽奖"][clickable=true][visibleToUser=true]', //261113，付款后抽奖
            '[vid="a0k"] > * +4 * >2 ImageView',
          ],
          actionMaximum: 1,
          resetMatch: 'activity',
          activityIds: [
            'com.jingdong.app.mall.bundle.cashierfinish.view.CashierUserContentCompleteActivity',
            '.bundle.cashierfinish.view.CashierUserContentCompletePopActivity',
          ],
        },
      ],
    },
    {
      key: 8,
      name: '领金豆页面的幸运奖励',
      desc: '251119',
      rules: [
        {
          matches: ['[text="幸运奖励"] +2 [text="点击领取"]'],
          actionMaximum: 2,
          resetMatch: 'match',
          activityIds: ['com.jd.lib.ttt.page.TTTMultiPageActivity'],
        },
      ],
    },
    {
      key: 9,
      name: '通知权限未开启',
      desc: '251123',
      rules: [
        {
          matches: [
            '[vid="bn"][text="通知权限未开启，无法成功提醒到您，去开启吧~"] <<n * + * > [vid="br"][text="取消"]',
          ],
          fastQuery: true,
          resetMatch: 'match',
          activityIds: ['com.jd.lib.ttt.page.TTTMultiPageActivity'],
        },
      ],
    },
    {
      key: 10,
      name: '弹窗，定位，取消',
      desc: '261231，添加 金条额度更新，我记住了',
      rules: [
        {
          anyMatches: [
            'View > View > @TextView[text=""][clickable=true][visibleToUser=true] - View > View > TextView[text="我记住了"]', //261231，弹窗，我记住了，X掉
            'View > View > View > @View[clickable=true][visibleToUser=true] > Image[text="关闭"]',
            '[vid="bv"][text*="定位"] +n * > [vid="br"][text="取消"]',
          ],
          resetMatch: 'match',
          activityIds: ['com.jingdong.app.mall.WebActivity'],
        },
      ],
    },
    {
      key: 11,
      name: '签到完成返回',
      desc: '',
      rules: [
        {
          action: 'back',
          matches: ['[text="今天已签到，获得奖励"]'],
          actionMaximum: 1,
          resetMatch: 'match',
          activityIds: ['com.jingdong.app.mall.WebActivity'],
        },
      ],
    },
    {
      key: 12,
      name: '开启刷脸支付',
      desc: '260310',
      rules: [
        {
          matches: [
            '@[id="com.jd.lib.jdpaysdk.feature:id/afl"][desc="关闭"] <n * +n * [id="com.jd.lib.jdpaysdk.feature:id/a8"][text="同意协议并立即开启"]',
          ],
          fastQuery: true,
          resetMatch: 'match',
          activityIds: [
            'com.wangyin.payment.jdpaysdk.counter.ui.pay.CounterActivity',
          ],
        },
      ],
    },
    {
      key: 13,
      name: '支付完后提示开启积分当钱花，X掉',
      desc: '260502',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds:
            'com.wangyin.payment.jdpaysdk.counter.ui.pay.CounterActivity',
          matches:
            '[id="com.jd.lib.jdpaysdk.feature:id/a2w"][text="积分当钱花 支付更优惠"] +n [id="com.jd.lib.jdpaysdk.feature:id/afl"][desc="关闭"]',
        },
      ],
    },
    {
      key: 14,
      name: '订单列表，未付款取消的订单，删除',
      desc: '260831',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.jd.lib.ordercenter.taro.OrderListActivityTaro',
          excludeMatches:
            'View[desc="确认删除该订单？"] < ViewGroup +n @ViewGroup[clickable=false][visibleToUser=true] > View[desc="删除"]',
          matches:
            'ViewGroup > View[desc="已取消"] +n ViewGroup > ViewGroup > View[clickable=false][visibleToUser=true][desc="删除订单"]',
        },
      ],
    },
    {
      key: 15,
      name: '确认删除该订单？，删除',
      desc: '260710',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 500,
          action: 'clickCenter',
          activityIds: 'com.jd.lib.ordercenter.taro.OrderListActivityTaro',
          matches:
            'View[desc="确认删除该订单？"] < ViewGroup +n @ViewGroup[clickable=false][visibleToUser=true] > View[desc="删除"]',
        },
      ],
    },

    {
      key: 16,
      name: '开启通知（物流）',
      desc: '260726，fastQuery=true，添加物流，促销，消息通知，',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'com.jingdong.app.mall.MainFrameActivity',
          anyMatches: [
            '@[id="com.jd.lib.message.feature:id/h7"] > [id="com.jd.lib.message.feature:id/h6"]',
            'Button[text="去开启通知"] <n LinearLayout + ImageView[desc="关闭"]',
            '[text*="开启消息通知"] <<n * + [desc="关闭"]',
          ],
        },
      ],
    },
    {
      key: 17,
      name: '去开启通知，X掉',
      desc: '260726，fastQuery=false',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.jingdong.app.mall.MainFrameActivity',
          anyMatches: [
            'Button[text="去开启通知"] <<n LinearLayout + ImageView[desc="关闭"][clickable=true][visibleToUser=true]', //261108，弹窗，开启消息通知，获取物流进度\n商品降价、优惠福利信息，X掉
            'Button[text="去开启通知"] <n LinearLayout + ImageView[desc="关闭"]',
          ],
        },
      ],
    },
    {
      key: 18,
      name: '京东秒送1分够',
      desc: '251218，添加外卖整点10-10，秒杀自提一分购',
      rules: [
        {
          actionCd: 200,
          anyMatches: [
            '[text="0153148071ca2233"] <<n * + * > [text="¥0.01"]',
            '@[desc="01532130f01b7d30"] > [text="01532130f01b7d30"]', //261231，外卖整点抢10-10
            '@Image <<n * + * > [text="到手价"] + [text="¥0.01"]', //秒杀自提一分购
          ],
          resetMatch: 'match',
          activityIds: ['com.jd.lib.babel.view.activity.BabelActivity'],
        },
      ],
    },
    {
      key: 19,
      name: '弹窗，恭喜解锁资格，我知道了',
      desc: '261231',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.jd.lib.babel.view.activity.BabelActivity',
          anyMatches: [
            'View > View > TextView[text="从【首页】点击【试用领取】专享"] + TextView[text="我知道了"][clickable=true][visibleToUser=true]', //261231，恭喜解锁资格，我知道了
          ],
        },
      ],
    },
    {
      key: 20,
      name: '秒杀自提一分购',
      desc: '260118',
      rules: [
        {
          matches: ['@Image <<n * + * > [text="到手价"] + [text="¥0.01"]'],
          resetMatch: 'match',
          activityIds: ['com.jd.lib.babel.view.activity.BabelActivity'],
        },
      ],
    },
    {
      key: 21,
      name: '下单后抽奖有金豆，立即领取',
      desc: '260507，		  actionMaximum:2,',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          action: 'clickCenter',
          matchRoot: true,
          activityIds:
            'com.jingdong.app.mall.bundle.cashierfinish.view.CashierUserContentCompleteActivity',
          matches:
            '[text^="恭喜你"] + * [text$="京豆"] +n @[text="立即领取"][clickable=true] > [text="立即领取"]',
        },
      ],
    },
    {
      key: 22,
      name: '补贴价0.01，立即购买',
      desc: '260118',
      rules: [
        {
          matches: ['LinearLayout > @FrameLayout [text="补贴价¥0.01"]'],
          fastQuery: true,
          resetMatch: 'match',
          activityIds: ['com.jd.lib.productdetail.ProductDetailPopActivity'],
        },
      ],
    },
    {
      key: 23,
      name: '补贴价0.01，去抢购',
      desc: '260118',
      rules: [
        {
          resetMatch: 'match',
          matches: ['[text="0点01元 已补 9.99元"] <n * + * > [text="去抢购"]'],
          fastQuery: true,
          activityIds: ['com.jingdong.manto.card.MantoLightActivity'],
        },
      ],
    },
    {
      key: 24,
      name: '弹窗，活动太火爆啦，晚点再来吧~，X掉',
      desc: '261120',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'com.jingdong.hybrid.halfsheet.WebHalfSheetActivity',
          matches:
            'View > View > TextView[text=""][clickable=true][visibleToUser=true] + TextView[text="活动太火爆啦，晚点再来吧~"]', //261120，弹窗，活动太火爆啦，晚点再来吧~，X掉
        },
      ],
    },
    {
      key: 25,
      name: '弹窗，请开启重要权限，以后再说',
      desc: '261222',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: 'com.jd.lib.mylive.view.activity.VideoLiveRoomActivity',
          matches:
            'LinearLayout > TextView[text="请开启重要权限"] +n LinearLayout > @Button[text="以后再说"][clickable=true][visibleToUser=true] + Button[text="去开启"]',
        },
      ],
    },
  ],
});
