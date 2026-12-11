import { defineGkdApp } from '@gkd-kit/define';
export default defineGkdApp({
  id: 'li.songe.gkd',
  name: 'GKD',
  groups: [
    {
      key: 1,
      name: '新版本',
      desc: '251121',
      rules: [
        {
          matches: ['[text="新版本"] +2 * > [text="取消"] + Button'],
          resetMatch: 'match',
          activityIds: ['li.songe.gkd.MainActivity'],
        },
      ],
    },
    {
      key: 2,
      name: '加载失败点击重试，老版本用',
      desc: '260813',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 100,
          forcedTime: 3000,
          activityIds: 'li.songe.gkd.MainActivity',
          anyMatches: [
            'View > TextView[text="加载失败, 点击重试"][clickable=true][visibleToUser=true]',
            '@[text="加载失败, 点击重试"] + View',
          ],
        },
      ],
    },
    {
      key: 3,
      name: '弹窗，删除当前快照，确定，老版本用',
      desc: '260910',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 500,
          forcedTime: 3000,
          anyMatches: [
            'View > TextView[text="删除快照"] + TextView[text="确定删除当前快照吗?"] +n @View[clickable=true][visibleToUser=true] > TextView[text="确定"] + Button',
            '[text="确定删除当前快照吗?"] +n @* > [text="确定"]',
          ],
          activityIds: ['li.songe.gkd.MainActivity'],
        },
      ],
    },
    {
      key: 4,
      name: '弹窗，导出备份，老版本用',
      desc: '260916',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          activityIds: 'li.songe.gkd.MainActivity',
          matches:
            'View > View > View[childCount=2] > TextView[text="导入备份"] + TextView[text="导出备份"]',
        },
      ],
    },
    {
      key: 5,
      name: '弹窗，保存到下载，老版本用',
      desc: '260916',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 3000,
          activityIds: 'li.songe.gkd.MainActivity',
          matches:
            'View > View > View[childCount=3] > TextView[text="分享到其他应用"] + @TextView[text="保存到下载"][clickable=true][visibleToUser=true] + TextView[text="生成链接(需科学上网)"]',
        },
      ],
    },
    {
      key: 6,
      name: '加载失败点击重试，新版本用',
      desc: '260926',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          actionCd: 0,
          forcedTime: 3000,
          activityIds: 'li.songe.gkd.MainActivity',
          matches: '@[text="加载失败, 点击重试"] + View',
        },
      ],
    },
    {
      key: 7,
      name: '弹窗，删除当前快照，确定，新版本用',
      desc: '261013，测试去掉matchTime',
      rules: [
        {
          resetMatch: 'match',
          forcedTime: 4000,
          actionCd: 100,
          action: 'clickCenter',
          anyMatches: [
            '[text="确定删除当前快照吗?"] +n @View[clickable=true][visibleToUser=true] > TextView[text="确定"]',
          ],
          activityIds: ['li.songe.gkd.MainActivity'],
        },
      ],
    },
    {
      key: 8,
      name: '弹窗，导出备份，新版本用',
      desc: '260916',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          forcedTime: 3000,
          activityIds: 'li.songe.gkd.MainActivity',
          matches:
            'View > View > View[childCount=2] > TextView[text="导入备份"] + TextView[text="导出备份"]',
        },
      ],
    },
    {
      key: 9,
      name: '弹窗，保存到下载，新版本用',
      desc: '260916',
      rules: [
        {
          resetMatch: 'match',
          action: 'clickCenter',
          forcedTime: 3000,
          activityIds: 'li.songe.gkd.MainActivity',
          matches:
            'View > View > View[childCount=3] > TextView[text="分享到其他应用"] + @TextView[text="保存到下载"][clickable=true][visibleToUser=true] + TextView[text="生成链接(需科学上网)"]',
        },
      ],
    },
    {
      key: 10,
      name: '删除所有快照，取消',
      desc: '260312',
      rules: [
        {
          matches: ['[text="确定删除所有快照记录?"] + @* > [text="取消"]'],
          actionCd: 0,
          resetMatch: 'match',
          activityIds: ['li.songe.gkd.MainActivity'],
        },
      ],
    },
    {
      key: 11,
      name: '确定删除所有触发记录，取消',
      desc: '260329',
      rules: [
        {
          matches: ['[text="确定删除所有触发记录?"] + @* > [text="取消"]'],
          actionCd: 0,
          resetMatch: 'match',
          activityIds: ['li.songe.gkd.MainActivity'],
        },
      ],
    },

    {
      key: 12,
      name: '规则保存到下载',
      desc: '251117，避免在其他菜单中点击',
      rules: [
        {
          matches: [
            '*[childCount=2] > [text="分享到其他应用"] + [text="保存到下载"]',
          ],
          resetMatch: 'match',
          activityIds: ['li.songe.gkd.MainActivity'],
        },
      ],
    },
    {
      key: 13,
      name: '应用规则自动开启',
      desc: 'D,260814，慎开',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 500,
          activityIds: 'li.songe.gkd.MainActivity',
          matches:
            'View[childCount=4] > View[childCount=2][clickable=true][visibleToUser=true][checked=false]',
        },
      ],
    },
    {
      key: 14,
      name: '关闭指定几个选项',
      desc: '261017',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 2000,
          action: 'clickCenter',
          activityIds: '.MainActivity',
          matches:
            '@View[clickable=true][visibleToUser=true] > TextView[text="音量快照" || text="截屏快照" || text="保存提示" || text="清除订阅"] +2 View[checked=true]',
        },
      ],
    },
    {
      key: 15,
      name: '弹窗，查看源码，新版本用2',
      desc: '261126',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 2000,
          //action:'clickCenter',
          activityIds: 'li.gkd.app.MainActivity',
          anyMatches: [
            'TextView[text="查看源码"] < @View[clickable=true][visibleToUser=true] + View[parent.childCount=2] > TextView[text="订阅设置"]',
            'TextView[text="查看源码"] < @View[clickable=true][visibleToUser=true] + View[parent.childCount=3] > TextView[text="订阅设置"]', //261126，弹窗，3个子菜单
          ],
        },
      ],
    },
    {
      key: 16,
      name: '弹窗，日志，保存到下载，新版本用2',
      desc: '261124',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 2000,
          //action:'clickCenter',
          activityIds: 'li.gkd.app.MainActivity',
          matches:
            'View[childCount=3] > TextView[text="分享"] + @TextView[text="保存到下载"][clickable=true][visibleToUser=true] + TextView[text="生成链接"]', //261125，弹窗，日志，保存到下载
        },
      ],
    },
    {
      key: 17,
      name: '弹窗，删除当前快照，确定，新版本用2',
      desc: '261124',
      rules: [
        {
          resetMatch: 'match',
          actionCd: 2000,
          //action:'clickCenter',
          activityIds: 'li.gkd.app.MainActivity',
          matches:
            'View > View > TextView[text="删除快照"] + ScrollView[text="确定删除当前快照吗?"] + View + @View[clickable=true][visibleToUser=true] > TextView[text="确定"] + Button', //261123，删除快照，确定
        },
      ],
    },
    {
      key: 18,
      name: '弹窗，导出备份，新版本用2',
      desc: '261124',
      rules: [
        {
          resetMatch: 'match',
          //actionCd: 2000,
          //action:'clickCenter',
          activityIds: 'li.gkd.app.MainActivity',
          matches:
            'View > View[childCount=2] > TextView[text="导入备份"] + TextView[text="导出备份"][clickable=true][visibleToUser=true]', //261125，弹窗，导出备份
        },
      ],
    },
    {
      key: 19,
      name: '弹窗，导出备份，保存到下载,新版本用2',
      desc: '261125',
      rules: [
        {
          resetMatch: 'match',
          //actionCd: 2000,
          //action:'clickCenter',
          activityIds: 'li.gkd.app.MainActivity',
          matches:
            'View > View > TextView[text="分享"] + TextView[text="保存到下载"][clickable=true][visibleToUser=true]', //261125，弹窗，导出备份，保存到下载
        },
      ],
    },
    {
      key: 20,
      name: '弹窗，删除规则，取消 或 确定',
      desc: '261128',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'li.gkd.app.MainActivity',
          anyMatches: [
            'View > TextView[text="删除规则"] + ScrollView + View + @View[clickable=true][visibleToUser=true] > TextView[text="确定"] + Button', //261128，弹窗，删除规则，取消 或 确定
            'View > TextView[text="删除规则"] + ScrollView + @View[clickable=true][visibleToUser=true] > TextView[text="取消"] + Button', //261128，弹窗，删除规则，取消 或 确定
          ],
        },
      ],
    },
    {
      key: 21,
      name: '弹窗，删除诊断记录，删除',
      desc: '261203',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'li.gkd.app.MainActivity',
          anyMatches: [
            'View > View > TextView[text="删除记录"] + ScrollView[text="删除选中的 1 条诊断记录？"] + View[clickable=true][visibleToUser=true] + @View[clickable=true][visibleToUser=true] > TextView[text="删除"] + Button', //261203，弹窗，删除诊断记录，删除
            'View > View > TextView[text="删除记录"] + ScrollView[text^="删除选中的" && text$="条诊断记录？"] + View[clickable=true][visibleToUser=true] + @View[clickable=true][visibleToUser=true] > TextView[text="删除"] + Button',
          ],
        },
      ],
    },
    {
      key: 22,
      name: '弹窗，删除快照，确定',
      desc: '261211',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'li.gkd.app.MainActivity',
          anyMatches: [
            //'View > TextView[text="删除快照"] + ScrollView + @View[clickable=true][visibleToUser=true] > TextView[text="取消"] + Button', //261204，删除快照，取消
            'View > TextView[text="删除快照"] + ScrollView + View + @View[clickable=true][visibleToUser=true] > TextView[text="确定"] + Button', //261204，删除快照，确定
          ],
        },
      ],
    },
    {
      key: 23,
      name: '弹窗，删除快照，取消',
      desc: '261211',
      rules: [
        {
          resetMatch: 'match',
          activityIds: 'li.gkd.app.MainActivity',
          anyMatches: [
            'View > TextView[text="删除快照"] + ScrollView + @View[clickable=true][visibleToUser=true] > TextView[text="取消"] + Button', //261204，删除快照，取消
            //'View > TextView[text="删除快照"] + ScrollView + View + @View[clickable=true][visibleToUser=true] > TextView[text="确定"] + Button', //261204，删除快照，确定
          ],
        },
      ],
    },
  ],
});
