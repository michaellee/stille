## 🌗 Stille

An Obsidian plugin that helps you focus on your writing, a section at a time.

![A screenshot of Stille](https://user-images.githubusercontent.com/1329644/197059096-7a3ad259-6fc3-4471-8f0b-e28c551152eb.png)

[Learn more about Stille.](https://michaelsoolee.com/obsidian-focus-plugin-stille/)

## Install Stille
You can [click on this link](https://obsidian.md/plugins?id=obsidian-stille) and it will open up Obsidian and give you the option to install Stille.

Or

You can install Stille from within Obsidian by going to `Settings > Community plugins` and clicking the **Browse** button under *Community plugins*. Then search for *Stille* in the search field.

## Getting started
- Once Stille is installed, make sure the plugin is activated under *Community plugins > Installed plugins* in *Settings*
- Once activated, you'll see a new moon-shaped icon in the left hand ribbon. This is the toggle to turn Stille on and off. You'll also see in the bottom status bar, a status for Stille that indicates whether it's on or off.
- You can also toggle Stille with the **Stille: Toggle** command from the command palette. To use a keyboard shortcut, assign one to that command under *Settings > Hotkeys*.
- To have Stille on whenever Obsidian starts, turn on **Start with Stille on** in Stille's settings.

## To develop

- Clone repository
- Run `npm i` to install dependencies
- Run `npm run dev`
- Run `npm run lint` to check the code against Obsidian's plugin guidelines

## To install from repo

- Follow steps above in "To develop" section
- Instead of running `npm run dev`, you want to run `npm run build`
- Create a folder in your vault's `.obsidian/plugins` folder called "obsidian-stille"
- Then copy and paste the `main.js`, `manifest.json` and `styles.css` files into the new folder
- Activate community plugins by turning off safe mode under settings and you should now see the option to turn on Stille

## To release

- Run `npm version patch` (or `minor` / `major`)
- Run `git push --follow-tags`
- GitHub Actions builds the plugin and creates a draft release. Add release notes and publish it

## Acknowledgement

[Limelight by Junegunn Choi](https://github.com/junegunn/limelight.vim)

## Show gratitude
If you've benefited from using [Stille for Obsidian](https://obsidian.md/plugins?id=obsidian-stille), please consider [buying me a slice of pizza](https://michaellee.gumroad.com/l/buy-michael-pizza) :pizza:

It keeps me motivated to continue to support and improve Stille.

## License

MIT
