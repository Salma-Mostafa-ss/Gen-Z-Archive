const cartoonlist=[
    {
        id:1,
        title:"CN1",
        image:"../images/CN 1.jpg",
        channel:"Cartoon Network",
    },
    {
        id:2,
        title:"CN2",
        image:"../images/CN 2.jpg",
        channel:"Cartoon Network",
    },
    {
        id:3,
        title:"CN3",
        image:"../images/CN 3.jpeg",
        channel:"Cartoon Network",
    },
    {
        id:4,
        title:"MBC3 1",
        image:"../images/MBC3 1.jpeg",
        channel:"MBC3",
    },
    {
        id:5,
        title:"MBC3 2",
        image:"../images/MBC3 2.jpeg",
        channel:"MBC3",
    },
    {
        id:6,
        title:"MBC3 3",
        image:"../images/MBC3 3.jpg",
        channel:"MBC3",
    },
    {
        id:7,
        title:"spacetoon1",
        image:"../images/spacetoon1.jpg",
        channel:"SpaceToon",
    },
    {
        id:8,
        title:"spacetoon2",
        image:"../images/spacetoon2.jpg",
        channel:"SpaceToon",
    },
    {
        id:9,
        title:"spacetoon3",
        image:"../images/spacetoon3.jpg",
        channel:"SpaceToon",
    },
    {
        id:10,
        title:"baream1",
        image:"../images/baream1.jpg",
        channel:"Baream",
    },
    {
        id:11,
        title:"baream2",
        image:"../images/baream2.jpg",
        channel:"Baream",
    },
    {
        id:12,
        title:"baream3",
        image:"../images/baream3.jpg",
        channel:"Baream",
    },
]

const gridContainer = document.getElementById("cartoons-grid");
const slider=document.getElementById("channelSlider");
const channels=["Cartoon Network","MBC3","SpaceToon","Baream"];




function displayCartoons(data) {
    gridContainer.innerHTML = ""; 

    data.slice(0, 3).forEach(function(cartoon) {
        
        const cardHTML = `
            <div class="slot-card">
                    <img src="${cartoon.image}" alt="${cartoon.title}" style=" width:100% ;height: 100%; object-fit: contain; padding: 10px;">
            </div>
        `;

        
        gridContainer.innerHTML += cardHTML;
    });
}
slider.addEventListener("input", function() {
    const selectedChannel = channels[this.value];
    const filteredCartoons = cartoonlist.filter(cartoon => cartoon.channel === selectedChannel);
    displayCartoons(filteredCartoons);
});

displayCartoons(cartoonlist.filter(item => item.channel == "Cartoon Network")); // عرض الرسوم المتحركة من Cartoon Network بشكل افتراضي