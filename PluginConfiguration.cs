using MediaBrowser.Model.Plugins;

namespace Jellyfin.Plugin.CustomFavicon
{
    public class PluginConfiguration : BasePluginConfiguration
    {
        public string FaviconUrl { get; set; } = string.Empty;
    }
}
