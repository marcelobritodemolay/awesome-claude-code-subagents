/**
 * Mock responses for demo mode (NEXT_PUBLIC_MOCK=true).
 * Simulates realistic health-coach answers with streaming character-by-character.
 */

export const MOCK_RESPONSES: Record<string, string> = {
  default: `Olá! Estou no **modo demo** — respondendo com dados simulados, sem consumir API.

Para ativar respostas reais, configure sua \`ANTHROPIC_API_KEY\` em \`.env.local\`.

---

Posso te ajudar com:

- **Treino** — montagem de planilhas, periodização, progressão de carga
- **Nutrição** — cálculo de macros, TDEE, timing de refeições
- **Sono** — protocolos de recuperação, higiene do sono
- **Recuperação** — HRV, deload, mobilidade

O que você gostaria de explorar?`,

  treino: `Ótimo! Vamos montar seu plano de treino. Antes de começar, preciso entender seu perfil:

### Perguntas de Assessment

1. **Objetivo principal**: ganho de massa, perda de gordura, força ou condicionamento?
2. **Nível de experiência**: iniciante (< 1 ano), intermediário (1–3 anos) ou avançado (3+ anos)?
3. **Disponibilidade**: quantos dias por semana e quanto tempo por sessão?
4. **Equipamento**: academia completa, home gym ou treino sem equipamento?
5. **Limitações**: alguma lesão ou restrição física?

---

**Exemplo de estrutura para intermediário (4 dias/semana):**

| Dia | Treino |
|-----|--------|
| Seg | Peito + Tríceps |
| Ter | Costas + Bíceps |
| Qui | Pernas |
| Sex | Ombros + Core |

Com base nas suas respostas, monto a planilha completa com exercícios, séries, repetições e progressão de carga.`,

  macros: `Vamos calcular seus macros! Para uma estimativa precisa, preciso de alguns dados:

### Dados necessários

- **Peso atual** (kg) e **altura** (cm)
- **Idade** e **sexo biológico**
- **Nível de atividade**: sedentário / levemente ativo / moderadamente ativo / muito ativo
- **Objetivo**: bulk (ganho) / cut (perda) / manutenção

---

**Fórmula base (Mifflin-St Jeor):**

\`\`\`
Homens: BMR = (10 × peso) + (6.25 × altura) − (5 × idade) + 5
Mulheres: BMR = (10 × peso) + (6.25 × altura) − (5 × idade) − 161
\`\`\`

**Exemplo para 80kg, 175cm, 28 anos, masculino, moderadamente ativo:**

| Macro | Quantidade |
|-------|-----------|
| Calorias (manutenção) | ~2.850 kcal |
| Proteína | 144–176g (1.8–2.2g/kg) |
| Gordura | 64–80g (0.8–1.0g/kg) |
| Carboidrato | ~350g (restante) |

Me passa seus dados e calculo exatamente para você!`,

  sono: `O sono é o maior fator de recuperação — mais impactante que qualquer suplemento. Veja o protocolo:

### Protocolo de Sono (baseado em evidências)

**Meta**: 7–9h por noite, com horários consistentes (mesmo nos fins de semana)

#### Rotina pré-sono (60–90 min antes de dormir)

1. **Luz**: diminuir iluminação, evitar telas ou usar óculos bloqueadores de luz azul
2. **Temperatura**: quarto entre 16–20°C (facilita a queda da temperatura corporal)
3. **Alimentação**: evitar refeições pesadas nas 2–3h antes de dormir
4. **Cafeína**: última dose até 14h (meia-vida ~6 horas)
5. **Wind-down**: leitura, alongamento leve, respiração 4-7-8

#### Métricas de qualidade

| Métrica | Meta |
|---------|------|
| Latência do sono | < 20 minutos |
| Eficiência | > 85% |
| Despertares | < 2 por noite |
| Disposição ao acordar | ≥ 7/10 |

Que aspecto do seu sono você quer melhorar primeiro?`,

  recuperacao: `Recuperação é onde o progresso acontece — o treino é apenas o estímulo. Veja as estratégias:

### Pilares da Recuperação

**1. Sono** (maior impacto)
- 7–9h de sono de qualidade = hormônio de crescimento, síntese proteica, reparo tecidual

**2. Nutrição pós-treino**
- Proteína dentro de 2h (0.3–0.5g/kg) — ativa a síntese proteica muscular
- Carboidrato para repor glicogênio (especialmente em treinos de alta volume)

**3. Recuperação ativa**
- Caminhada 20–30 min, bike leve ou natação em dias de descanso
- Melhora o fluxo sanguíneo sem adicionar estresse

**4. HRV como guia**
- HRV em queda por 3+ dias = reduzir intensidade ou adicionar descanso
- HRV estável/crescente = pode progredir normalmente

**5. Deload a cada 4–8 semanas**
- Reduza volume em 40–50% mantendo a intensidade
- Permite supercompensação e previne overtraining

Você está sentindo sinais de overtraining ou quer otimizar algum aspecto específico?`,
};

/** Choose a mock response based on keywords in the last user message */
export function pickMockResponse(userMessage: string): string {
  const msg = userMessage.toLowerCase();
  if (msg.includes("treino") || msg.includes("muscula") || msg.includes("plano") || msg.includes("workout"))
    return MOCK_RESPONSES.treino;
  if (msg.includes("macro") || msg.includes("caloria") || msg.includes("nutri") || msg.includes("diet"))
    return MOCK_RESPONSES.macros;
  if (msg.includes("sono") || msg.includes("sleep") || msg.includes("dormir"))
    return MOCK_RESPONSES.sono;
  if (msg.includes("recupera") || msg.includes("recovery") || msg.includes("hrv") || msg.includes("descanso"))
    return MOCK_RESPONSES.recuperacao;
  return MOCK_RESPONSES.default;
}
