# Briefing de imagens — Triunfo Service Transporte

Todas as imagens do site já existem localmente em `public/images/` (geradas por `scripts/generate-placeholders.mjs`) — painéis escuros com brilho dourado e um ícone discreto de carro, sem depender de internet e sem risco de imagem quebrada. Todos os arquivos são **WebP** para carregar mais leve. Para trocar por uma foto real: gere a imagem com o prompt correspondente, exporte em formato **.webp** e **salve por cima do arquivo existente, com o mesmo nome**, em `public/images/`. Nenhuma alteração de código é necessária — `lib/images.ts` já aponta para esses caminhos.

Para regenerar todos os placeholders (ex.: depois de mudar a paleta de cores): `node scripts/generate-placeholders.mjs`.

A imagem do Hero carrega com `priority` (carregamento imediato, sem lazy loading, por aparecer acima da dobra). Todas as demais imagens (frota e serviços) usam lazy loading automático do `next/image`.

## Padrão visual (aplicar em todas as imagens reais)

Luxo discreto · cores escuras (preto/grafite) · luz dourada e cinematográfica · carros limpos · alta resolução · estilo fotografia profissional e ultra realista · **sem texto**, **sem logos falsos**, **sem placas de carro legíveis**, **sem marcas exageradas**.

## Hero

| Campo | Valor |
|---|---|
| Arquivo | `public/images/hero.webp` |
| Dimensão recomendada | 1200×1500px (proporção 4:5, retrato) |

**Prompt:** SUV premium blindado preto parado em frente a um hotel de luxo no Rio de Janeiro, à noite, iluminação dourada, motorista executivo abrindo a porta, ambiente sofisticado, estilo cinematográfico, ultra realista, alta resolução, luxo discreto, segurança premium.

## Frota

Dimensão recomendada para todas: 1200×750px (proporção 16:10).

| Veículo | Arquivo | Prompt |
|---|---|---|
| Jeep Commander Blindado | `public/images/commander.webp` | SUV preto premium, blindado, em frente a hotel cinco estrelas, iluminação noturna, visual executivo, segurança, luxo e imponência. |
| Toyota Corolla Cross | `public/images/corolla-cross.webp` | SUV moderno em cenário urbano nobre, aparência elegante, ideal para executivos, viagens e transfer aeroporto. |
| Honda HR-V | `public/images/hrv.webp` | SUV moderno em área empresarial premium, visual limpo, confortável e sofisticado. |
| Volkswagen Virtus | `public/images/virtus.webp` | Sedã executivo em frente a prédio corporativo, aparência discreta, confortável e profissional. |

## Serviços

Dimensão recomendada para todas: 1200×900px (proporção 4:3).

| Serviço | Arquivo | Prompt |
|---|---|---|
| Transfer Aeroporto | `public/images/airport-transfer.webp` | Motorista executivo aguardando passageiro na área de desembarque de um aeroporto, veículo premium ao fundo, iluminação elegante, clima sofisticado e discreto. |
| Eventos Corporativos | `public/images/corporate-events.webp` | Veículo executivo estacionado em frente a um centro de convenções ou prédio corporativo iluminado à noite, atmosfera profissional e luxuosa. |
| Casamentos | `public/images/wedding.webp` | Veículo premium decorado discretamente para casamento, em frente a um local de festa elegante, luz dourada, clima romântico e sofisticado. |
| Viagens Executivas | `public/images/executive-travel.webp` | Executivo entrando em veículo premium em uma rodovia ou área urbana nobre, sensação de viagem de negócios, luz cinematográfica. |
| Transporte com Motorista | `public/images/chauffeur.webp` | Motorista uniformizado abrindo a porta traseira de um veículo executivo para um passageiro, cenário urbano sofisticado, luz dourada. |
| Atendimento para Hotéis e Clientes VIP | `public/images/hotel-vip.webp` | Veículo premium parado na entrada de um hotel de luxo, funcionário do hotel e motorista recebendo um hóspede, ambiente cinco estrelas, iluminação noturna elegante. |
