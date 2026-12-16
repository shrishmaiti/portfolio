---
layout: post
title: About
permalink: /about/
comments: true
gallery_images:
  - IMG_1440.jpeg
  - IMG_1453.jpeg
  - IMG_1474.jpeg
  - IMG_1507.jpeg
  - IMG_2467.jpeg
  - IMG_2503.jpeg
  - IMG_2533.jpeg
  - IMG_2596.jpeg
  - IMG_2697.jpeg
  - IMG_2748.jpeg
  - IMG_2761.jpeg
---

<!-- markdownlint-disable MD033 -->

## Who am I?

My name is Shrish Maiti, and I am the author of this page! I live in a family of five, with a dad, mom, sister, and grandma. Both of my parents are Indian, but I have been born and raised in San Diego, California. Below are the state flags Me and/or my family have visited.

<comment>
Flags of the states below are made using Wikipedia images
</comment>

<!-- The OCS grid grammar styles the container; JavaScript uses its id to add locations. -->
<div class="ocs__grid ocs__grid--card" id="grid_container">
    <!-- content will be added here by JavaScript -->
</div>

<script>
    // 1. Make a connection to the HTML container defined in the HTML div
    var container = document.getElementById("grid_container"); // This container connects to the HTML div

    // 2. Define a JavaScript object for our http source and our data rows for the Living in the World grid
    var http_source = "https://upload.wikimedia.org/wikipedia/commons/";
    var living_in_the_world = [
      {"flag": "0/01/Flag_of_California.svg", "greeting": "Lived here for my entire life.", "description": "California - Residence"},
      {"flag": "f/f1/Flag_of_Nevada.svg", "greeting": "Visited Las Vegas in the summer of 2023", "description": "Nevada - Visited"},
      {"flag": "f/f2/Flag_of_Massachusetts.svg", "greeting": "Toured Harvard. This and all following flags were during my school's East Coast trip.", "description": "Massachusetts - Visited"},
      {"flag": "0/03/Flag_of_Washington,_D.C.svg", "greeting": "Saw the White House and other government landmarks.", "description": "Washington, D.C. - Visited"},
      {"flag": "4/47/Flag_of_Virginia.svg", "greeting": "Briefly driven through during my school's East Coast trip.", "description": "Virginia - Visited"},
      {"flag": "1/1a/Flag_of_New_York.svg", "greeting": "Ate delicious food like New York Pizza.", "description": "New York - Visited"},
      {"flag": "f/f7/Flag_of_Pennsylvania.svg", "greeting": "Saw the grave of Benjamin Franklin.", "description": "Pennsylvania - Visited"},
      {"flag": "9/92/Flag_of_New_Jersey.svg", "greeting": "Nothing extraordinary, but cool locations to see.", "description": "New Jersey - Visited"}
    ];

    // 3a. The OCS card grid adjusts its columns to the available space.

    // 3b. Build grid items inside of our container for each row of data
    for (const location of living_in_the_world) {
        // Create a grid cell for each location
        var gridItem = document.createElement("div");
        gridItem.className = "ocs__grid-cell";
        // Add "img" HTML tag for the flag
        var img = document.createElement("img");
        img.className = "ocs__image-frame ocs__image-frame--thumbnail";
        img.src = http_source + location.flag; // concatenate the source and flag
        img.alt = location.flag + " Flag"; // add alt text for accessibility

        // Add "p" HTML tag for the description
        var description = document.createElement("p");
        description.textContent = location.description; // extract the description

        // Add "p" HTML tag for the greeting
        var greeting = document.createElement("p");
        greeting.textContent = location.greeting;  // extract the greeting

        // Append img and p HTML tags to the grid item DIV
        gridItem.appendChild(img);
        gridItem.appendChild(description);
        gridItem.appendChild(greeting);

        // Append the grid item DIV to the container DIV
        container.appendChild(gridItem);
    }
</script>

### Interests / Hobbies  
Top 3 Animanga's I've Seen (in no particular order except One Piece at #1)  

[🏴‍☠️] One Piece  

  - Watched entirity of Pre-Time-Skip on Netflix
  - Currently on chapter 800 in the manga
  - Own many pieces of One Piece merchandise.  

[♾️] Jujutsu Kaisen  

  - Watched entirity of the anime
  - Read entirity of the manga + modulo  

[⚽] Blue Lock  

  - Watched entirity of the anime
  - Keeping up with the ongoing manga  

Aside from watching / reading, I also enjoy many hobbies such as video games, playing guitar, and soccer!  

If I were to say what I'd be interested in developing for this class, I'd say something along the lines of making games with a lot of depth in them. What do I mean by this? I want to make games that aren't one-dimensional clickers or platformers. I want to make games with intricate mechanics that require active thought by the player to perform well on. Perhaps something like a pirate trading game where you need to balance multiple resources while maximizing profits on the seas!  


### Travel

I have travelled to many places, but a vast majority of them have been when I was too young to rememeber. So, the times I've travelled now that I'm older have been much more memorable.

- Outside of my 5 person family, I have relatives living in India currently. In my trip to Kolkatta shown below, I went to both the city and a village on the outskirts of the country, which was truly a fascinating experience for a suburben dweller such as myself.
- The gallery of photos has some of my photos from Kolkatta and the U.S. East Coast school trip I had last year.

<comment>
Gallery of Pics
</comment>
{% comment %}
Assign the one-per-line front matter list for the gallery iteration.
{% endcomment %}
{% assign gallery_images = page.gallery_images %}
<div class="ocs__grid ocs__grid--gallery">
  {% comment %}
  Render one OCS thumbnail for each filename in the list.{% endcomment %}
  {% for image in gallery_images %}
  <div class="ocs__grid-cell">
    <div class="ocs__image-frame ocs__image-frame--cover ocs__image-frame--thumbnail">
      <img src="{{site.baseurl}}/images/about/{{image}}" alt="Image {{forloop.index}}">
    </div>
  </div>
  {% endfor %}
</div>
