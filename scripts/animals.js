//for the sidebar images, i'm thinking we index all the animal photos into an array, pick 6 random indexes, and display those photos.

//actually, let's just shuffle the animalPhotos array and pick the first six

const animalPhotos = [
    "images/animals/0.jpg", "images/animals/1.jpg", "images/animals/2.jpg", "images/animals/3.jpg", "images/animals/4.jpg",
    "images/animals/5.jpg", "images/animals/6.jpg", "images/animals/7.jpg", "images/animals/8.jpg", "images/animals/9.jpg",
    "images/animals/10.jpg", "images/animals/11.jpg", "images/animals/12.jpg", "images/animals/13.jpg", "images/animals/14.jpg",
    "images/animals/15.jpg", "images/animals/16.jpg", "images/animals/17.jpg", "images/animals/18.jpg", "images/animals/19.jpg",
    "images/animals/20.jpg", "images/animals/21.jpg", "images/animals/22.jpg", "images/animals/23.jpg", "images/animals/24.jpg"
];

const animalIndexes = [
    0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24
]

// shuffle the animalPhotos array, destroying it in the process and transferring its contents to aniPicsShuffled, shuffled
const aniPicsShuffled = [];
while (animalPhotos.length) {
    
    var randomIndex = Math.floor(Math.random() * animalPhotos.length),
        element = animalPhotos.splice(randomIndex, 1)

        aniPicsShuffled.push(element[0]);

}

// set the sidebar images to the first 6 photos in the shuffled array
// i know this would be better with a loop, but it was giving me issues


            document.getElementById("image0").src = aniPicsShuffled[0];
            document.getElementById("image1").src = aniPicsShuffled[1];
            document.getElementById("image2").src = aniPicsShuffled[2];
            document.getElementById("image3").src = aniPicsShuffled[3];
            document.getElementById("image4").src = aniPicsShuffled[4];
            document.getElementById("image5").src = aniPicsShuffled[5];

//phone rule for when the sidebar images are gone
    document.getElementById("image6").src = aniPicsShuffled[0];

//tablet rule for when the sidebar images are all on the same side
    document.getElementById("image7").src = aniPicsShuffled[3];
    document.getElementById("image8").src = aniPicsShuffled[4];
    document.getElementById("image9").src = aniPicsShuffled[5];