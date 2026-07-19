
// i use the let veriable to store the images in an array
// i have done 4 images for this assignment
let images = [
    "dog-meme.1.jpg",
    "dog-meme.2.jpg",
    "dog-meme.3.jpg",
    "dog-meme.4.jpg",

];
// the let veriable currentImage is used to store the current image index this will be used to change the 
// image when the user clicks the next or previous button
 let currentImage = 0;
// this line will display the first image in the array when the page loads
 document.getElementById("imgSlide").src =images[currentImage];
//  this function will be called when the user clicks the next button it will move to the next image
 function nextImage() {
     // Increase the image index by one
    currentImage++; 
    if (currentImage >= images.length) {
        currentImage = 0;
    }
    document.getElementById("imgSlide").src=images[currentImage];
 }
 // This function moves to the previous image
 function previousImage() {
    currentImage--;
    if (currentImage < 0) {
        currentImage = images.length - 1;
    }
    document.getElementById("imgSlide").src=images[currentImage];
 }