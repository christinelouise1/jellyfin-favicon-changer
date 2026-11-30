(function() {
    const pluginId = 'a1b2c3d4-e5f6-7890-abcd-ef1234567890';
    
    function applyFavicon() {
        if (window.ApiClient) {
            ApiClient.getPluginConfiguration(pluginId).then(function(config) {
                let link = document.querySelector("link[rel*='icon']") || document.createElement('link');
                link.type = 'image/x-icon';
                link.rel = 'shortcut icon';
                
                if (config && config.FaviconUrl && config.FaviconUrl.trim() !== '') {
                    link.href = config.FaviconUrl;
                } else {
                    link.href = '/web/assets/img/favicon.ico';
                }
                document.getElementsByTagName('head')[0].appendChild(link);
            });
        }
    }

    document.addEventListener('DOMContentLoaded', applyFavicon);
    document.addEventListener('viewshow', applyFavicon);
})();
