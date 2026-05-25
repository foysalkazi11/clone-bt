The design technique that fills the empty space around an image in a lightbox with colors or patterns derived from that image is often referred to as Image Color Extraction, Dynamic Backgrounds, or a Blurred Background Effect. It works by identifying the dominant colors in the photo to create a matched, non-distracting background overlay. 
Squarespace Forum
Squarespace Forum
 +1
Key Techniques and Terminology
Image Color Extraction/Dynamic Backgrounds: Components (like in Framer) analyze the image's palette and generate a matching solid or gradient background, ensuring the overlay fits the image perfectly.
Blurred/Blurred Background Effect: Often used in lightbox, navigation bars, or app UI, a "frosted glass" or blurry version of the image is used as the background, a technique commonly achieved with CSS backdrop-filter.
Active Space Management: A design strategy used to turn empty "white space" into a meaningful part of the composition, rather than just empty space, by color-matching it to the content. 
YouTube
YouTube
 +4
Implementation Details
Web/App Development: This is frequently achieved using JavaScript libraries like Color Thief to pull colors and apply them to the surrounding div, or using the [backdrop-filter: blur()](https://support.undsgn.com/hc/en-us/articles/21026569848221-Blurred-translucent-Navbar) CSS property.


