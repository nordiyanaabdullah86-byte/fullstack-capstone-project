/*jshint esversion: 8 */
const natural = require('natural');

function analyzeSentiment(text) {
    const Analyzer = natural.SentimentAnalyzer;
    const stemmer = natural.PorterStemmer;
    const analyzer = new Analyzer('English', stemmer, 'senticon');
    return analyzer.getSentiment(text.split(/\W+/).filter(Boolean));
}

module.exports = { analyzeSentiment };
