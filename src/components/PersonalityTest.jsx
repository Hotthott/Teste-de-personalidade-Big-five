import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { questions, factorInfo, responseScale } from '../data/questions';
import { calculateScores, interpretScore, getPercentile, shuffleQuestions } from '../utils/scoring';
import Results from './Results';

const PersonalityTest = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [responses, setResponses] = useState({});
  const [shuffledQuestions, setShuffledQuestions] = useState([]);
  const [showResults, setShowResults] = useState(false);
  const [scores, setScores] = useState(null);

  useEffect(() => {
    // Embaralha as questões no início do teste
    setShuffledQuestions(shuffleQuestions(questions));
  }, []);

  const handleResponse = (questionId, value) => {
    setResponses(prev => ({
      ...prev,
      [questionId]: parseInt(value)
    }));
  };

  const nextQuestion = () => {
    if (currentQuestion < shuffledQuestions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      // Calcular resultados
      const calculatedScores = calculateScores(responses, questions);
      setScores(calculatedScores);
      setShowResults(true);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const restartTest = () => {
    setCurrentQuestion(0);
    setResponses({});
    setShowResults(false);
    setScores(null);
    setShuffledQuestions(shuffleQuestions(questions));
  };

  const progress = ((currentQuestion + 1) / shuffledQuestions.length) * 100;
  const currentQ = shuffledQuestions[currentQuestion];
  const hasResponse = currentQ && responses[currentQ.id] !== undefined;

  if (showResults && scores) {
    return <Results scores={scores} onRestart={restartTest} />;
  }

  if (shuffledQuestions.length === 0) {
    return <div className="flex justify-center items-center h-64">Carregando...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center">
            Teste de Personalidade Big Five
          </CardTitle>
          <CardDescription className="text-center">
            Avaliação Científica dos Cinco Grandes Fatores de Personalidade
          </CardDescription>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm text-muted-foreground">
              Questão {currentQuestion + 1} de {shuffledQuestions.length}
            </span>
            <span className="text-sm text-muted-foreground">
              {Math.round(progress)}% concluído
            </span>
          </div>
          <Progress value={progress} className="mb-4" />
        </CardHeader>
        
        <CardContent>
          <div className="space-y-6">
            <div className="text-lg font-medium leading-relaxed">
              {currentQ.text}
            </div>
            
            <RadioGroup
              value={responses[currentQ.id]?.toString() || ""}
              onValueChange={(value) => handleResponse(currentQ.id, value)}
              className="space-y-3"
            >
              {responseScale.map((option) => (
                <div key={option.value} className="flex items-center space-x-3">
                  <RadioGroupItem 
                    value={option.value.toString()} 
                    id={`option-${option.value}`}
                  />
                  <Label 
                    htmlFor={`option-${option.value}`}
                    className="text-sm cursor-pointer flex-1 py-2"
                  >
                    {option.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>
            
            <div className="flex justify-between pt-6">
              <Button 
                variant="outline" 
                onClick={prevQuestion}
                disabled={currentQuestion === 0}
              >
                Anterior
              </Button>
              
              <Button 
                onClick={nextQuestion}
                disabled={!hasResponse}
                className="min-w-24"
              >
                {currentQuestion === shuffledQuestions.length - 1 ? 'Finalizar' : 'Próxima'}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="mt-6 text-center text-sm text-muted-foreground">
        <p>
          Responda com honestidade. Não há respostas certas ou erradas.
        </p>
      </div>
    </div>
  );
};

export default PersonalityTest;

