# Focus This Tab

Hide distractions on desktop YouTube with three independent switches. Focus This Tab is a free, open-source LocalTab extension.

**Chrome Web Store link coming soon.**

## Try it in Chrome

1. Clone this repository or select **Code → Download ZIP** and extract it.
2. Open `chrome://extensions` in Chrome 106 or later and turn on **Developer mode**.
3. Select **Load unpacked** and choose the folder containing `manifest.json`.
4. Open desktop YouTube and select **Focus This Tab** from the Extensions menu. Pin the focus icon for faster access.

## Choose what to hide

- **Recommendations** hides regular recommendations on the home feed and beside videos.
- **Shorts** hides Shorts shelves, cards, and shortcuts in YouTube’s navigation. You can still open a Shorts link directly.
- **Comments** hides the comments section on video pages.

The switches leave the player and its controls available. They apply to the current tab, including when YouTube changes pages without a full reload. Reload the tab to reset the switches. YouTube changes its page layout occasionally, so some elements may still appear.

## Privacy

Focus This Tab makes no network requests and saves no settings or browsing history. There are no accounts, analytics, ads, or paid features. The **Source** link opens GitHub when you choose it.

| Permission | Purpose |
| --- | --- |
| `activeTab` | Gives temporary access to the YouTube tab where you open the popup. |
| `scripting` | Applies the stylesheet and updates the switches in that tab. |

## Licence

Released under the [MIT License](LICENSE.txt). The licence and privacy information are available in the popup. Report bugs and layout changes in [GitHub Issues](https://github.com/nimaparsi/focus-this-tab/issues).
