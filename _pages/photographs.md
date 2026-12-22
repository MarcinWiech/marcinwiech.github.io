---
layout: page
permalink: /photographs/
title: photographs
description:
nav: true
nav_order: 5
photos:
  - file: madeira-sunrise.jpg
    alt: Sunrise over the mountains and a winding road in Madeira
  - file: madeira-mountain-ridge.jpg
    alt: A steep mountain ridge in Madeira
  - file: madeira-coastal-headland.jpg
    alt: A green headland above the sea in Madeira
  - file: california-beachfront.jpg
    alt: People walking along a palm-lined beachfront in California
  - file: california-skatepark.jpg
    alt: A skateboarder at a palm-lined skatepark in California
  - file: california-coast.jpg
    alt: The California coast in evening light
  - file: japan-mountain-ridge.jpg
    alt: A green mountain ridge under low clouds in Japan
  - file: japan-mountain-trail.jpg
    alt: A rocky mountain trail lined with red flowers in Japan
  - file: japan-valley-sunset.jpg
    alt: A village under a pink sky in a Japanese valley
  - file: japan-stone-path.jpg
    alt: Two people walking on a wooded stone path in Japan
  - file: japan-pagoda-at-dusk.jpg
    alt: A Japanese pagoda and lanterns at dusk
  - file: japan-temple-courtyard.jpg
    alt: A sunlit temple courtyard framed by a wooden gate
  - file: japan-garden-pavilion.jpg
    alt: A pavilion among trees beside a garden pond in Japan
  - file: japan-wooded-path.jpg
    alt: A path through tall trees in Japan
  - file: sea.jpg
  - file: bikes.jpg
  - file: horse.jpeg
  - file: mountains1.jpeg
  - file: mountains2.jpeg
  - file: yurt.jpeg
  - file: rapperswil_jona.jpeg
  - file: pilatus.jpeg
  - file: louvre_park.jpeg
  - file: city_sunset_2.jpeg
  - file: city_night.jpeg
  - file: city_sunset.jpeg
  - file: 10.jpeg
  - file: 9.jpeg
  - file: 8.jpeg
  - file: 7.jpeg
  - file: 6.jpeg
  - file: 5.jpeg
  - file: 4.jpeg
  - file: 2.jpeg
  - file: 3.jpeg
  - file: 1.jpeg
---

Here you will find a collection of my favorite photographs capturing beautiful moments and scenery from around the world. From vibrant cityscapes to serene landscapes, I strive to capture the essence of every place I visit through my lens. I hope my photographs will inspire you to explore new destinations and appreciate the beauty of the world around us.

<div class="photograph-grid">
  {% for photo in page.photos %}
    {% assign path = photo.file | prepend: 'assets/img/photographs/' %}
    <a href="{{ path | relative_url }}" aria-label="View photo {{ forloop.index }}{% if photo.alt %}: {{ photo.alt | escape }}{% endif %}">
      {% include figure.liquid path=path alt=photo.alt class="img-fluid rounded z-depth-1" %}
    </a>
  {% endfor %}
</div>

<dialog class="photograph-viewer" aria-label="Photograph viewer">
  <div class="photograph-viewer-header">
    <span class="photograph-count" aria-live="polite"></span>
    <button type="button" class="photograph-close" aria-label="Close viewer" autofocus>×</button>
  </div>
  <div class="photograph-stage">
    <button type="button" class="photograph-previous" aria-label="Previous photo">‹</button>
    <img alt="" draggable="false">
    <button type="button" class="photograph-next" aria-label="Next photo">›</button>
  </div>
  <div class="photograph-thumbnails" role="group" aria-label="Choose a photo"></div>
</dialog>

<script defer src="{{ '/assets/js/photograph-viewer.js' | relative_url }}"></script>
