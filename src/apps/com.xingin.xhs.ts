import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.xingin.xhs',
  name: '小红书',
  groups: [
    {
      key: 1,
      name: '弹窗，打开通知，X掉',
      desc: '261119，fastQuery=true,clickable=true',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds:
            'com.xingin.authorization.NotificationAuthorizationTranslucentActivity',
          anyMatches: [
            'FrameLayout > @ImageView[vid="mNegativeImageView"][clickable=true][visibleToUser=true] - LinearLayout > TextView[text^="打开通知"][vid="mDescTextView"] + TextView[text="确认"][vid="mPositiveTextView"]',
            'TextView[text="打开推送通知"][vid="tv_title"] < LinearLayout + View + LinearLayout > @TextView[text="取消"][vid="tv_cancel"][clickable=true][visibleToUser=true] +2 TextView[text="确认"][vid="btn_confirm"]', //261119，弹窗，打开通知
          ],
        },
      ],
    },
    {
      key: 2,
      name: '打开通知',
      desc: '260208',
      rules: [
        {
          anyMatches: [
            '[vid="0_resource_name_obfuscated"] > [vid="0_resource_name_obfuscated"]',
            '[vid="mDescTextView"] <<n * +n [vid="mNegativeImageView"]',
          ],
          resetMatch: 'match',
          activityIds:
            'com.xingin.authorization.NotificationAuthorizationTranslucentActivity',
        },
      ],
    },
    {
      key: 3,
      name: '发送通知，拒绝',
      desc: '260629',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds:
            'com.xingin.authorization.NotificationAuthorizationTranslucentActivity',
          anyMatches: [
            'TextView[vid="tv_title"][text*="发送通知"] < LinearLayout + LinearLayout > TextView[vid="btn_deny"][clickable=true]',
          ],
        },
      ],
    },
    {
      key: 4,
      name: '开启通知',
      desc: '260927',
      rules: [
        {
          anyMatches: [
            '[vid="0_resource_name_obfuscated"][text="开启"] + [vid="0_resource_name_obfuscated"]',
            '[vid="notificationContentView"] + * > [vid="hintImageView"]',
          ],
          resetMatch: 'match',
          activityIds: ['com.xingin.xhs.index.v2.IndexActivityV2'],
        },
      ],
    },
    {
      key: 5,
      name: '弹窗，关注推送',
      desc: '270102',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          anyMatches: [
            'TextView[text="打开推送通知"][vid="tv_title"] < LinearLayout + View + LinearLayout > @TextView[text="取消"][vid="tv_cancel"][clickable=true][visibleToUser=true] +2 TextView[text="确认"][vid="btn_confirm"]', //261119，弹窗，打开通知，X掉
            '[vid="guideSnackBar"] [vid="closeButton"]',
            '[vid="guide"] [vid="close"]',
          ],
          activityIds: ['com.xingin.xhs.index.v2.IndexActivityV2'],
        },
      ],
    },
    {
      key: 6,
      name: '弹窗，未成人模式，关闭 或 不再提醒',
      desc: '260919',
      rules: [
        {
          resetMatch: 'match',
          fastQuery: true,
          activityIds: 'com.xingin.xhs.index.v2.IndexActivityV2',
          matches:
            'ViewGroup > TextView[text="未成年人模式"][vid="kidsModeMinorTitleTv"] + ImageView[desc="关闭"][vid="kidsModeMinorCloseIv"][clickable=true][visibleToUser=true] +n TextView[text="不再提醒"][vid="kidsModeMinorNoRemindBtn"][clickable=true][visibleToUser=true]',
        },
      ],
    },
    {
      key: 7,
      name: '弹窗，去发布，X掉',
      desc: '270102',
      rules: [
        {
          fastQuery: true,
          resetMatch: 'match',
          activityIds: '.index.v2.IndexActivityV2',
          anyMatches: [
            'LinearLayout > @ImageView[vid="close"][visibleToUser=true] + TextView[vid="title"]', //270102，弹窗，查看我的年度诗篇，X掉
            'LinearLayout[vid="dialog"] > @ImageView[vid="close"][visibleToUser=true] +n TextView[text="去发布"][vid="buttonText"]',
          ],
        },
      ],
    },
    {
      key: 8,
      name: '删除全部搜索历史，确认',
      desc: '260213，',
      rules: [
        {
          matches: [
            '[vid="title"][text="删除全部搜索历史"] + * > [vid="main_normal_btn"][text="确认"]',
          ],
          fastQuery: true,
          resetMatch: 'match',
          activityIds: ['com.xingin.alioth.search.GlobalSearchActivity'],
        },
      ],
    },
  ],
});
