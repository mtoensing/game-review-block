=== Game Review Block ===
Contributors:      MarcDK
Tags:              block, review, schema, rating, shortscore
Requires at least: 5.9
Tested up to:      7.2
Stable tag:        5.0.2
Requires PHP:      7.0
License:           GPL-2.0-or-later
License URI:       https://www.gnu.org/licenses/gpl-2.0.html
Donate link:       https://marc.tv/out/donate

Add a review rating block with a score from 1 to 10 to your post. Adds schema.org meta data for Rich Results in search engines. 

== Description ==

Add a review rating block with a score from 1 to 10 to your post. Adds schema.org meta data for Rich Results in search engines. 

= Features =

* Easily extend your Gutenberg posts with a review box.
* Add a rating score, game title and a short description. That's it. 
* schema.org structured data and html microformats are added automatically. 
* Valid HTML output.
* Inherits the style and typography of your theme.
* 4 blocks: Game Review Box, Game List, Game Table and Random Game.
* Live editor preview: the review score updates instantly while moving the slider in the backend.
* Game Review add your review box.
* Game List adds a list of all your rated games.
* Random Game displays a random game title and links it to the coresponding post.

Contribute to this plugin on [GitHub](https://github.com/mtoensing/game-review-block).

== Installation ==

1. Upload the plugin files to the `/wp-content/plugins/game-review` directory, or install the plugin through the WordPress plugins screen directly.
1. Activate the plugin through the 'Plugins' screen in WordPress

== Changelog ==
= 5.0.2 =
* Animate the review table rows when the table first comes into view and when visitors change the sort order.
* Respect the visitor’s reduced-motion preference.
* Tested with WordPress 7.2.

= 5.0.1 =
* Prepared release for WordPress 7.0 compatibility.


= 5.0.0 =
* Major release with broad internal updates across editor preview, render logic, table handling, caching and CI workflows.
* Improved live backend preview for the review score while moving the slider.
* Improved cache busting for frontend assets after plugin updates.
* Improved game table sorting, table targeting and styling.
* Improved game list grouping and random game cache handling.

= 4.9.2 =
* Updated dependencies and rebuild with wp-scripts 31.6.0.
* Tested compatibility with WordPress 6.9
* Fixed: Review box score now updates live in the backend while moving the slider.

= 4.9.1 =
* Tested compatibility with WordPress 6.9 
* Upgrade to block api V3.

= 4.8.6 =
* Fixed: Sorting for decimal values.
* Fixed: Caching

= 4.8 =
* Tested compatibility with WordPress 6.8
* Fixed variable sanitization.

= 4.6 =
* Better random game block with pre- and post text.
* Better game table styling.

= 4.3 =
* Added sorting urls to review table.
* Tested with recent WordPress version.

= 4.2 =
* CSS fix for link color on hover.

= 4.0.7 = 
* Blocks have better names
* Removed font-size from Random Block.

= 4.0.0 =
* New: Game Table Block with sorting 

= 3.9.3 =
* Tested with WordPress 6.4.
* Removed deprecated filter function.

= 3.9.2 =
* Fixed: Line-break with decimal ratings.

= 3.9.1 =
* Compatible with WordPress 6.3

= 3.9 =
* Feature: Random game block allows to set a minimum rating.

= 3.7 =
* Added animation to the game review block with vanilla js. 

== Screenshots ==
1. Game Review block in Gutenberg editor.
2. Game Review block in the theme 
3. Game Review blocks: game-list, review-box, random-game
