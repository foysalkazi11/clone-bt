
  &__imageWrap {
    position: relative;
    max-width: 42rem;
    width: 100%;
    aspect-ratio: 5 / 1;
    min-height: 10rem;
    margin: 0 auto;
    overflow: hidden;
    z-index: 1;
  }

  max-width: 42rem back — the image stays centered at 672px max, blur fills the header edge-to-edge behind it. Blur is only visible when the panel is wider than 672px (one or zero side panels open). At narrow states (both panels open) the image fills the available width and blur hides behind it, which is expected.

  Let's do 4:1 but increase height slight so margins are closer to buttons

    &__imageWrap {
    position: relative;
    max-width: 44rem;
    width: 100%;
    aspect-ratio: 4 / 1;
    min-height: 11rem;
    margin: 0 auto;
    overflow: hidden;
    z-index: 1;
  }


  44rem ÷ 4 = 11rem — the numbers align perfectly so the aspect-ratio and min-height agree at max-width. Banner image spec is cleanly 4:1. The extra 1rem of height (~16px) gives the content more breathing room above the PinStrip.

  48rem ÷ 4 = 12rem — still clean 4:1, one rem taller (~16px more).