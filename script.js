function analyzeSentiment() {

    let text = document.getElementById("feedback").value.toLowerCase();
    let result = document.getElementById("result");

    let words = text.split(/\s+/).filter(word => word.length > 0);
    let wordCount = words.length;

    let positiveWords = ["good", "great", "excellent", "amazing", "happy", "satisfied", "love", "awesome", "fantastic"];
    let negativeWords = ["bad", "poor", "worst", "terrible", "sad", "disappointed", "hate", "awful", "horrible"];

    let positiveCount = 0;
    let negativeCount = 0;

    words.forEach(word => {
        if (positiveWords.includes(word)) {
            positiveCount++;
        }
        if (negativeWords.includes(word)) {
            negativeCount++;
        }
    });

    document.getElementById("wordCount").innerText = wordCount;
    document.getElementById("positiveScore").innerText = positiveCount;
    document.getElementById("negativeScore").innerText = negativeCount;

    let totalSentimentWords = positiveCount + negativeCount;
    let percentage = totalSentimentWords === 0 ? 0 : (positiveCount / totalSentimentWords) * 100;

    let progressBar = document.getElementById("progressBar");
    progressBar.style.width = percentage + "%";

    if (positiveCount > negativeCount) {
        result.innerHTML = "😊 Overall Sentiment: Positive";
        result.style.color = "green";
        progressBar.style.background = "green";
    }
    else if (negativeCount > positiveCount) {
        result.innerHTML = "😞 Overall Sentiment: Negative";
        result.style.color = "red";
        progressBar.style.background = "red";
    }
    else {
        result.innerHTML = "😐 Overall Sentiment: Neutral";
        result.style.color = "orange";
        progressBar.style.background = "orange";
    }
}

function clearText() {
    document.getElementById("feedback").value = "";
    document.getElementById("result").innerHTML = "";
    document.getElementById("wordCount").innerText = "0";
    document.getElementById("positiveScore").innerText = "0";
    document.getElementById("negativeScore").innerText = "0";
    document.getElementById("progressBar").style.width = "0%";
}