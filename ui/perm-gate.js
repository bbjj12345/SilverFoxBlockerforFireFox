/*
 * ui/perm-gate.js —— 「网站访问权限被撤销」提示条（Firefox 专用能力，Chromium 上恒隐藏）
 *
 * 为什么单独一个文件：
 *   同一段逻辑要出现在两个页面（设置页与弹窗），实现却只能有一份 —— 否则以后改文案
 *   或改申请方式时，必然有一边忘记改（这正是 C-0 说的「改 A 必须记得改 B」）。
 *   两个页面各自只留一行 `mountPermGate(PF, $)`，删掉本文件两处都报 import 错，
 *   不会静默失效。
 *
 * 边界：
 *   · 只吃元素（`$` 由调用方给）与宿主端口（`PF.permissions`），不 import 任何模块；
 *   · Chromium 上 `permissions` 不存在 → 直接隐藏，等于这块界面不存在（安装即授予）；
 *   · **申请必须发生在用户点击里**（Firefox 的 permissions.request 要求用户手势），
 *     所以绝不能放在加载路径上。
 */
export function mountPermGate(PF, $) {
  var box = $('permGate');
  var btn = $('permGrant');
  if (!box || !btn) return;
  var perms = PF && PF.permissions;
  var REQ = { origins: ['<all_urls>'] };

  function apply(granted) {
    box.hidden = !!granted;
  }

  // 没有 permissions 能力（Chromium）：当作已授权，界面保持隐藏
  if (!perms || !perms.contains) { apply(true); return; }

  function check() {
    try {
      perms.contains(REQ, function (ok) {
        void (PF.runtime && PF.runtime.lastError);
        apply(ok);
      });
    } catch (e) {}
  }

  btn.addEventListener('click', function () {
    try {
      perms.request(REQ, function (granted) {
        void (PF.runtime && PF.runtime.lastError);
        apply(granted);
        // 授到权后立刻复查一次：个别版本回调给的 granted 与 contains 的结论会差一拍
        if (granted) setTimeout(check, 0);
      });
    } catch (e) {}
  });

  // 用户可能在另一个标签页的 about:addons 里改过权限，切回本页时再确认一次
  document.addEventListener('visibilitychange', function () { if (!document.hidden) check(); });
  check();
}
