function openPopup(title, text, youtubeEmbedUrl, imagesList) {
    document.getElementById("popupTitle").textContent = title;
    document.getElementById("popupText").textContent = text;
    document.getElementById("popupVideo").src = youtubeEmbedUrl;

    const imagesBox = document.getElementById("popupImages");
    imagesBox.innerHTML = "";

    for (let i = 0; i < imagesList.length; i++) {
        const img = document.createElement("img");
        img.src = imagesList[i];
        imagesBox.appendChild(img);
    }

    document.getElementById("popupBg").style.display = "flex";
}

function closePopup() {
    document.getElementById("popupVideo").src = "";
    document.getElementById("popupBg").style.display = "none";
}