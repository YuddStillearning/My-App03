import react, { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from 'react-native-safe-area-context';
import { questions } from '../data/questions';
import QuestionsCard from '../components/QuestionsCard';

const QuizScreen = () => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(false);

    const handleAnswerSelection = (selectedOption) => {
        const currentQuestion = questions[currentQuestionIndex];
        if (selectedOption === currentQuestion.answer) {
            setScore(score + 1);
        }


        //pindah ke pertanyaan berikutnya atau tampilkan hasil
        const nextQuestionIndex = currentQuestionIndex + 1;
        if (nextQuestionIndex < questions.length) {
            setCurrentQuestionIndex(nextQuestionIndex);
        } else {
            setShowResult(true);
        }
    };

    const resetQuiz = () => {
        setCurrentQuestionIndex(0);
        setScore(0);
        setShowResult(false);
    };


    if (showResult) {
        return (
            <View style={styles.container}>
                <View style={styles.resultcontainer}>
                    <Text style={styles.resultText}>Quiz Selesai!</Text>
                    <Text style={style.scoreText}>
                        Skor Anda: {score} dari {questions.length}
                    </Text>
                    <TouchableOpacity style={styles.resetButton} onPress={resetQuiz}>
                        <Text style={styles.resetButtonText}>Ulangi Quiz</Text>
                        </TouchableOpacity>
                </View>
            </View>
        );
    }

    const currentQuestion = questions[currentQuestionIndex];

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.header}>Kuis Pengetahuan Umum</Text>
            <Text style={styles.progressText}>
                pertanyaan {currentQuestionIndex + 1} dari {questions.length}
            </Text>
            <questionsCard question={currentQuestion.question} option={currentQuestion.options} handleAnswerSelection={handleAnswerSelection} />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#e8e8e8',
        padding: 20,
        justifyContent: 'center',
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
    },
    progressText: {
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 10,
    },
    resultcontainer: {
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#fff',
        borderRadius: 10,
    },
    resultText: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    scoreText: {
        fontSize: 20,
        marginBottom: 20,
    },
    resetButton: {
        backgroundColor: '#007bff',
        padding: 15,
        borderRadius: 8,
    },
    resetButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default QuizScreen;