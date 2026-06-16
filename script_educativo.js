
        // Dados baseados estritamente na imagem fornecida
        const itemsData = [
            { id: 1,  emoji: "👞", syllables: ["SA", "PA", "TO"], missingIndex: 2 },
            { id: 2,  emoji: "⚽", syllables: ["BO", "LA"], missingIndex: 1 },
            { id: 3,  emoji: "🪥", syllables: ["ES", "CO", "VA"], missingIndex: 2 },
            { id: 4,  emoji: "🪘", syllables: ["A", "PI", "TO"], missingIndex: 2 }, // Apito (representado por apito/som)
            { id: 5,  emoji: "👄", syllables: ["BO", "CA"], missingIndex: 1 },
            { id: 6,  emoji: "🍌", syllables: ["BA", "NA", "NA"], missingIndex: 2 },
            { id: 7,  emoji: "⚔️", syllables: ["ES", "PA", "DA"], missingIndex: 2 },
            { id: 8,  emoji: "👢", syllables: ["BO", "TA"], missingIndex: 1 },
            { id: 9,  emoji: "🦜", syllables: ["A", "RA", "RA"], missingIndex: 2 },
            { id: 10, emoji: "🧥", syllables: ["CA", "BI", "DE"], missingIndex: 0 },
            { id: 11, emoji: "🐧", syllables: ["TU", "CA", "NO"], missingIndex: 2 },
            { id: 12, emoji: "🎂", syllables: ["BO", "LO"], missingIndex: 1 },
            { id: 13, emoji: "🪜", syllables: ["ES", "CA", "DA"], missingIndex: 2 },
            { id: 14, emoji: "✏️", syllables: ["A", "PON", "TA", "DOR"], missingIndex: 0 },
            { id: 15, emoji: "🧪", syllables: ["CO", "LA"], missingIndex: 0 },
            { id: 16, emoji: "🐎", syllables: ["CA", "VA", "LO"], missingIndex: 0 },
            { id: 17, emoji: "🍲", syllables: ["PA", "NE", "LA"], missingIndex: 0 },
            { id: 18, emoji: "🐄", syllables: ["VA", "CA"], missingIndex: 0 },
            { id: 19, emoji: "✒️", syllables: ["CA", "NE", "TA"], missingIndex: 0 }
        ];

        // Inicializar aplicação
        const syllablesBank = document.getElementById('syllablesBank');
        const exerciseGrid = document.getElementById('exerciseGrid');

        // Extrai apenas as sílabas que faltam e embaralha para o banco de opções
        const missingSyllables = itemsData.map(item => item.syllables[item.missingIndex]);
        
        // Função simples para embaralhar array
        function shuffle(array) {
            return array.sort(() => Math.random() - 0.5);
        }

        const shuffledSyllables = shuffle([...missingSyllables]);

        // Renderizar o banco de sílabas arrastáveis
        shuffledSyllables.forEach((syl, index) => {
            const dragEl = document.createElement('div');
            dragEl.classList.add('drag-item');
            dragEl.setAttribute('draggable', 'true');
            dragEl.id = `syl-${index}`;
            dragEl.innerText = syl;
            
            // Eventos de Drag para Mobile e Desktop
            dragEl.addEventListener('dragstart', dragStart);
            
            syllablesBank.appendChild(dragEl);
        });

        // Renderizar os cards de palavras
        itemsData.forEach(item => {
            const card = document.createElement('div');
            card.classList.add('card');

            const iconDiv = document.createElement('div');
            iconDiv.classList.add('icon-placeholder');
            iconDiv.innerText = item.emoji;

            const wordBoxes = document.createElement('div');
            wordBoxes.classList.add('word-boxes');

            item.syllables.forEach((syl, index) => {
                const box = document.createElement('div');
                box.classList.add('box');
                
                if (index === item.missingIndex) {
                    box.classList.add('drop-zone');
                    box.dataset.correctSyllable = syl;
                    box.dataset.itemId = item.id;
                    
                    // Eventos de Drop
                    box.addEventListener('dragover', dragOver);
                    box.addEventListener('dragenter', dragEnter);
                    box.addEventListener('dragleave', dragLeave);
                    box.addEventListener('drop', dragDrop);
                    
                    // Permitir clique para remover a sílaba adicionada de volta
                    box.addEventListener('click', removeSyllable);
                } else {
                    box.classList.add('fixed');
                    box.innerText = syl;
                }
                
                wordBoxes.appendChild(box);
            });

            card.appendChild(iconDiv);
            card.appendChild(wordBoxes);
            exerciseGrid.appendChild(card);
        });

        // Lógica do Drag and Drop
        let draggedElement = null;

        function dragStart(e) {
            draggedElement = this;
            e.dataTransfer.setData('text/plain', this.innerText);
            e.dataTransfer.setData('source-id', this.id);
        }

        function dragOver(e) {
            e.preventDefault();
        }

        function dragEnter(e) {
            e.preventDefault();
            if (this.classList.contains('drop-zone')) {
                this.classList.add('hovered');
            }
        }

        function dragLeave() {
            this.classList.remove('hovered');
        }

        function dragDrop(e) {
            this.classList.remove('hovered');
            
            const syllableText = e.dataTransfer.getData('text/plain');
            const sourceId = e.dataTransfer.getData('source-id');
            const originalDragEl = document.getElementById(sourceId);

            // Se já tem um item na caixa, devolve ele pro banco antes de aceitar o novo
            if (this.innerText !== "") {
                return; // Evita sobreposição direta sem limpar
            }

            this.innerText = syllableText;
            this.style.backgroundColor = '#ffeb3b';
            this.style.borderStyle = 'solid';

            // Opcional: Esconde do banco de palavras ao ser arrastada
            if(originalDragEl) originalDragEl.style.visibility = 'hidden';
            this.dataset.originId = sourceId;
        }

        // Remover sílaba colocada ao clicar na caixa
        function removeSyllable() {
            if (this.innerText !== "") {
                const originId = this.dataset.originId;
                const originalDragEl = document.getElementById(originId);
                
                if (originalDragEl) {
                    originalDragEl.style.visibility = 'visible';
                }
                
                this.innerText = "";
                this.style.backgroundColor = 'var(--box-bg)';
                this.style.borderStyle = 'dashed';
                this.classList.remove('correct', 'wrong');
            }
        }

        // Função de Validação (Botão Verificar)
        function checkAnswers() {
            const dropZones = document.querySelectorAll('.drop-zone');
            
            dropZones.forEach(zone => {
                const answer = zone.innerText.trim();
                const correctAnswer = zone.dataset.correctSyllable;

                if (answer === "") {
                    zone.classList.remove('correct', 'wrong');
                } else if (answer === correctAnswer) {
                    zone.classList.remove('wrong');
                    zone.classList.add('correct');
                } else {
                    zone.classList.remove('correct');
                    zone.classList.add('wrong');
                }
            });
            if (incomplete) {
                alert("Ops! Você esqueceu de preencher algumas palavrinhas. Complete todas e tente novamente! ✏️");
            } else if (correctCount === totalItems) {
                alert("🌟 PARABÉNS! 🌟\nVocê acertou todas as sílabas e completou o desafio perfeitamente! 🎉👏🦖");
            } else {
                alert("Quase lá! Algumas sílabas não estão no lugar certo. Dê uma olhadinha nas caixas vermelhas e tente novamente! 💪✨");
            }
        
        }