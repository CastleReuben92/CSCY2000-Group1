// Pair each photograph with its description before shuffling.
const animalDescriptions = [
    "A black bear walking on a log",
    "A black bear with a cub in a grassy meadow",
    "A bison standing among yellow wildflowers",
    "A bison rolling in a dusty field",
    "A bison standing in dry grass",
    "A spotted wild cat looking out from a tree",
    "A bobcat standing on a moss-covered branch",
    "A bobcat resting in the fork of a tree",
    "A deer crossing a road in front of a car",
    "An antlered deer standing in sagebrush",
    "An antlered deer on a rocky hillside",
    "A bull elk lowering its antlers toward the ground",
    "A bull elk standing among trees",
    "A gray fox sitting in a wooded clearing",
    "A gray fox curled up on the forest floor",
    "A gray fox standing in a rocky clearing",
    "A dark bird perched above a red-rock canyon",
    "A raven on a fence rail with red cliffs behind it",
    "A rattlesnake coiled on red sand",
    "A rattlesnake stretched across gravel",
    "A patterned snake tucked beneath a piece of wood",
    "A tarantula walking across red sand",
    "A tarantula on a pebble-covered surface",
    "A wild turkey displaying its tail feathers",
    "Three wild turkeys standing in a grassy clearing"
];

const animalPhotos = animalDescriptions.map((alt, index) => ({
    src: `images/animals/${index}.jpg`,
    alt
}));

for (let index = animalPhotos.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [animalPhotos[index], animalPhotos[other]] = [animalPhotos[other], animalPhotos[index]];
}

animalPhotos.slice(0, 10).forEach(({ src, alt }, index) => {
    const image = document.getElementById(`image${index}`);
    if (!image) return;
    image.alt = alt;
    image.src = src;
});

// Once hosted, share the current page rather than assuming who hosts it.
if (location.protocol === "https:" || location.protocol === "http:") {
    if (!["localhost", "127.0.0.1", "[::1]"].includes(location.hostname)) {
        const shareUrl = encodeURIComponent(location.origin + location.pathname);
        const destinations = {
            facebook: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`,
            linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`
        };
        document.querySelectorAll("footer a[data-share]").forEach(link => {
            if (destinations[link.dataset.share]) link.href = destinations[link.dataset.share];
        });
    }
}
