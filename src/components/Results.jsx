import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { factorInfo } from '../data/questions';
import { interpretScore, getPercentile } from '../utils/scoring';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Results = ({ scores, onRestart }) => {
  // Preparar dados para o gráfico
  const chartData = Object.entries(scores).map(([factor, score]) => ({
    factor: factorInfo[factor].name,
    score: score,
    percentage: (score / 50) * 100
  }));

  return (
    <div className="max-w-6xl mx-auto p-6">
      <Card className="mb-6">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold">
            Seus Resultados do Big Five
          </CardTitle>
          <CardDescription>
            Análise científica dos seus traços de personalidade
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Gráfico de Barras */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Visão Geral dos Seus Traços</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="factor" 
                  angle={-45}
                  textAnchor="end"
                  height={100}
                  fontSize={12}
                />
                <YAxis domain={[0, 50]} />
                <Tooltip 
                  formatter={(value) => [`${value}/50`, 'Pontuação']}
                  labelFormatter={(label) => `${label}`}
                />
                <Bar dataKey="score" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Resultados Detalhados */}
      <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
        {Object.entries(scores).map(([factor, score]) => {
          const info = factorInfo[factor];
          const interpretation = interpretScore(score);
          const percentile = getPercentile(score);
          const percentage = (score / 50) * 100;
          
          return (
            <Card key={factor} className="h-full">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-xl">{info.name}</CardTitle>
                  <Badge variant={
                    interpretation === 'Alto' ? 'default' :
                    interpretation === 'Médio-Alto' ? 'secondary' :
                    interpretation === 'Médio' ? 'outline' :
                    interpretation === 'Médio-Baixo' ? 'secondary' : 'outline'
                  }>
                    {interpretation}
                  </Badge>
                </div>
                <CardDescription>{info.description}</CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Pontuação: {score}/50</span>
                    <span>Percentil: {percentile}º</span>
                  </div>
                  <Progress value={percentage} className="h-3" />
                </div>
                
                <div className="text-sm text-muted-foreground">
                  {score >= 30 ? info.highScore : info.lowScore}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Interpretação Geral */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Interpretação dos Resultados</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="prose max-w-none">
            <p className="text-sm text-muted-foreground leading-relaxed">
              <strong>Como interpretar seus resultados:</strong> Os escores do Big Five representam suas tendências 
              comportamentais em cinco dimensões fundamentais da personalidade. Cada dimensão é um espectro contínuo, 
              não uma categoria fixa. Pontuações mais altas indicam maior presença da característica, enquanto 
              pontuações mais baixas indicam menor presença.
            </p>
            
            <p className="text-sm text-muted-foreground leading-relaxed">
              <strong>Importante:</strong> Não existem resultados "bons" ou "ruins". Cada perfil de personalidade 
              tem suas próprias forças e desafios. Este teste é baseado no modelo científico mais aceito na 
              psicologia da personalidade e pode ajudar no autoconhecimento e desenvolvimento pessoal.
            </p>
            
            <p className="text-sm text-muted-foreground leading-relaxed">
              <strong>Limitações:</strong> Este teste é uma ferramenta de autoavaliação e não substitui uma 
              avaliação psicológica profissional. Os resultados podem variar dependendo do seu estado emocional 
              atual e contexto de vida.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Botão para refazer o teste */}
      <div className="flex justify-center mt-8">
        <Button onClick={onRestart} size="lg">
          Refazer o Teste
        </Button>
      </div>
    </div>
  );
};

export default Results;

