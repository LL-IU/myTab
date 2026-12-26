/**
 * MyTab v3.3 —— 存储层
 * 集中管理 localStorage 的历史键位（与 v2/v3 完全兼容，旧数据无缝读取）：
 * 0-25 网址  27-52 图标  54-79 本地图片图标(DataURL)
 * 81-106 名称  108-133 本地图标文件名  135-160 文字图标颜色
 * -1 背景  -2 显隐链接  -3 时间颜色  -4 链接颜色  -5 自定义引擎  -6 当前引擎
 * -7 WebDAV 配置  -8 上次同步时间（不属于备份数据，clearAll / 导入备份不清除）
 * -9 自动聚焦搜索框  -10 界面动效（1=开 0=关，空=跟随系统）
 */
(function (NS) {
    'use strict';

    const hrefKey = (i) => String(i);
    const iconKey = (i) => String(i + 27);
    const localIconKey = (i) => String(i + 54);
    const nameKey = (i) => String(i + 81);
    const localIconNameKey = (i) => String(i + 108);
    const tileColorKey = (i) => String(i + 135);

    const get = (k) => localStorage.getItem(k);
    const set = (k, v) => localStorage.setItem(k, String(v));
    const del = (k) => localStorage.removeItem(k);
    // 便捷写入：空值（null / undefined / ''）等价删除
    const write = (k, v) => (v ? set(k, v) : del(k));

    const storage = {
        /* ---- 快捷链接 ---- */
        getHref: (i) => get(hrefKey(i)),
        setHref: (i, v) => write(hrefKey(i), v),
        getIcon: (i) => get(iconKey(i)),
        setIcon: (i, v) => write(iconKey(i), v),
        getLocalIcon: (i) => get(localIconKey(i)),
        setLocalIcon: (i, v) => write(localIconKey(i), v),
        getLocalIconName: (i) => get(localIconNameKey(i)),
        setLocalIconName: (i, v) => write(localIconNameKey(i), v),
        getName: (i) => get(nameKey(i)),
        setName: (i, v) => write(nameKey(i), v),
        getTileColor: (i) => get(tileColorKey(i)),
        setTileColor: (i, v) => write(tileColorKey(i), v),
        clearSlot: (i) => {
            del(hrefKey(i));
            del(iconKey(i));
            del(localIconKey(i));
            del(localIconNameKey(i));
            del(nameKey(i));
            del(tileColorKey(i));
        },

        /* ---- 设置项 ---- */
        getBg: () => get(-1),
        setBg: (v) => write(-1, v),
        getHideLinks: () => get(-2),
        setHideLinks: (v) => set(-2, v),
        getTimeColor: () => get(-3),
        setTimeColor: (v) => set(-3, v),
        getLinkColor: () => get(-4),
        setLinkColor: (v) => set(-4, v),
        getCustomEngine: () => {
            const raw = get(-5);
            if (!raw) return null;
            try { return JSON.parse(raw); } catch (e) { return null; } // 忽略损坏的自定义引擎
        },
        setCustomEngine: (e) => set(-5, JSON.stringify(e)),
        getEngineIndex: () => {
            const idx = parseInt(get(-6), 10);
            return isNaN(idx) ? 0 : idx;
        },
        setEngineIndex: (i) => set(-6, String(i)),

        /* ---- WebDAV 同步（v3.5；配置不属于备份数据，导入备份 / clearAll 均不清除） ---- */
        getWebdav: () => get(-7),
        setWebdav: (c) => set(-7, JSON.stringify(c)),
        getLastSync: () => get(-8),
        setLastSync: (v) => set(-8, String(v)),

        /* ---- 界面偏好（v3.7，空值 = 默认行为） ---- */
        getAutoFocus: () => get(-9),
        setAutoFocus: (v) => write(-9, v),
        getMotion: () => get(-10),
        setMotion: (v) => write(-10, v),

        /* ---- 数据管理 ---- */
        // 清空全部已知键位（导入前调用）
        clearAll: () => {
            for (let i = 0; i < 26; i++) {
                del(hrefKey(i)); del(iconKey(i)); del(localIconKey(i));
                del(localIconNameKey(i)); del(nameKey(i)); del(tileColorKey(i));
            }
            del(-1); del(-2); del(-3); del(-4); del(-5); del(-6);
        }
    };

    /* ================= 导出 ================= */
    NS.storage = storage;
})(window.MyTab = window.MyTab || {});
