let environmentTitle = "Cemetery Drive, November 1";
let anniversaryDate = "13th anniversary";
let clickCount = 0;
let whisperState = "calm";
let hiddenRevealed = false;

let atmosphericElements = [
    "It smells like rain and moss.",
    "You feel weightless. Your mind is quiet.",
    "Forgotten memories are emerging..."
];

let mainEntity = {
    name: "Loved One",
    type: "Spirit / Memory",
    mood: "sorrowful and familiar",
    message: "It can't speak. He wants you to know he misses you too."
};

function reactToWhisper(tone) {
    if (tone === "startled") {
        $("#ghost").addClass("ghost-vanished");
        $("#environment-output").html("You startle the spirit—it dissolves into the mist.");
    } else {
        $("#ghost").removeClass("ghost-vanished");
        $("#environment-output").html("The air settles and the ghost reappears before you.");
    }
}

$(document).ready(function() {

    $("#title").click(function() {
        clickCount++;
        $("#environment-output").html(`<strong>Environment:</strong> ${environmentTitle} (${anniversaryDate})`);
    });

    $("#elements").click(function() {
        clickCount++;
        let listHtml = "<strong>YOU</strong><ul>";
        for (let i = 0; i < atmosphericElements.length; i++) {
            listHtml += `<li>${atmosphericElements[i]}</li>`;
        }
        listHtml += "</ul>";
        $("#environment-output").html(listHtml);
    });

    $("#entity").click(function() {
        clickCount++;
        $("#environment-output").html(`<strong>Entity:</strong> ${mainEntity.name} — ${mainEntity.mood}. "${mainEntity.message}"`);
    });

    $("#counter").click(function() {
        clickCount++;
        $("#environment-output").html(`You have interacted with the spirit <strong>${clickCount}</strong> time(s).`);
    });

    $("#whisper").click(function() {
        clickCount++;
        if (whisperState === "calm") {
            whisperState = "startled";
        } else {
            whisperState = "calm";
        }
        reactToWhisper(whisperState);
    });

    $(".candles-container img").hover(
        function() {
            $(this).addClass("candle-lit");
            $("#environment-output").html("The candle flame steadies and casts a warm glow.");
        },
        function() {
            $(this).removeClass("candle-lit");
        }
    );

    $(document).on("mousemove", function(e) {
        let shiftX = ((e.clientX / $(window).width()) - 0.5) * 55;
        let shiftY = ((e.clientY / $(window).height()) - 0.5) * 32;
        $("#fog").css("transform", `translate(${shiftX.toFixed(1)}px, ${shiftY.toFixed(1)}px)`);
    });

    $("#ghost").on("dblclick", function() {
        hiddenRevealed = !hiddenRevealed;
        $(this).toggleClass("ghost-close", hiddenRevealed);
        if (hiddenRevealed) {
            $("#environment-output").html(
                `<strong>Hidden Memory:</strong> For a moment, you hear an echo of his laugh. Is this real?`
            );
        } else {
            $("#environment-output").html("The memory fades back into the wind.");
        }
    });

    $(document).on("keydown", function(e) {
        if (e.key === "Escape") {
            whisperState = "calm";
            hiddenRevealed = false;
            $("#ghost").removeClass("ghost-vanished ghost-close");
            $(".candles-container img").removeClass("candle-lit");
            $("#fog").removeClass("fog-stirred").css("transform", "");
            $("#environment-output").html("The environment returns to stillness.");
        }
    });

});