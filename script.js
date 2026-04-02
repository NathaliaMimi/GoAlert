
        const mockDb = {
            "GA-DEMO123": {
                category: "Segurança Pública",
                date: "10/05/2024",
                location: "Centro, Lisboa",
                status: "forwarded",
                update: "A denúncia foi encaminhada para a esquadra local para averiguação imediata.",
                progress: 75
            }
        };

        function showSection(sectionName) {
            document.querySelectorAll('main > section').forEach(s => s.classList.add('hidden'));
            const target = document.getElementById(`section-${sectionName}`);
            target.classList.remove('hidden');
            target.classList.add('animate-fade-in');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function nextStep(current, next) {
            document.getElementById(`step-${current}`).classList.add('hidden');
            const nextEl = document.getElementById(`step-${next}`);
            nextEl.classList.remove('hidden');
            nextEl.classList.add('animate-fade-in');
            
            const indicators = document.querySelectorAll('.step-indicator');
            indicators.forEach(ind => {
                const step = parseInt(ind.getAttribute('data-step'));
                if(step < next) {
                    ind.classList.add('bg-green-600', 'text-white');
                    ind.classList.remove('bg-red-600', 'bg-slate-200');
                    ind.innerHTML = '<i class="lucide-check size-4"></i>';
                } else if(step === next) {
                    ind.classList.add('bg-red-600', 'text-white');
                    ind.classList.remove('bg-green-600', 'bg-slate-200');
                    ind.innerHTML = next;
                } else {
                    ind.classList.add('bg-slate-200', 'text-slate-500');
                    ind.classList.remove('bg-red-600', 'bg-green-600');
                    ind.innerHTML = step;
                }
            });
        }

        function handleReportSubmit(e) {
            e.preventDefault();
            const protocol = 'GA-' + Math.random().toString(36).substr(2, 8).toUpperCase();
            const category = document.querySelector('input[name="category"]:checked')?.value || 'Geral';
            
            mockDb[protocol] = {
                category: category,
                date: new Date().toLocaleDateString('pt-PT'),
                location: document.getElementById('report-bairro').value || 'Não informado',
                status: 'received',
                update: "Aguardando triagem inicial.",
                progress: 25
            };

            document.getElementById('final-protocol').textContent = protocol;
            showSection('success');
            showToast("Denúncia registada!");
        }

        function searchProtocol() {
            const val = document.getElementById('search-protocol').value.toUpperCase().trim();
            const resDiv = document.getElementById('protocol-result');
            const emptyDiv = document.getElementById('protocol-empty');
            
            const data = mockDb[val];
            if(data) {
                emptyDiv.classList.add('hidden');
                resDiv.classList.remove('hidden');
                document.getElementById('res-protocol').textContent = val;
                document.getElementById('res-date').textContent = data.date;
                document.getElementById('res-category').textContent = data.category;
                document.getElementById('res-location').textContent = data.location;
                document.getElementById('res-update').textContent = data.update;
                document.getElementById('status-progress').style.width = data.progress + "%";
                updateDots(data.status);
            } else {
                resDiv.classList.add('hidden');
                emptyDiv.classList.remove('hidden');
            }
        }

        function updateDots(status) {
            const states = ['received', 'analysis', 'forwarded', 'completed'];
            const idx = states.indexOf(status);
            states.forEach((s, i) => {
                const dot = document.getElementById(`dot-${s}`);
                dot.classList.toggle('bg-red-600', i <= idx);
                dot.classList.toggle('bg-slate-200', i > idx);
            });
        }

        function copyProtocol() {
            const text = document.getElementById('final-protocol').textContent;
            const el = document.createElement('textarea');
            el.value = text;
            document.body.appendChild(el);
            el.select();
            document.execCommand('copy');
            document.body.removeChild(el);
            showToast("Código copiado!");
        }

        function showToast(msg) {
            const toast = document.getElementById('toast');
            document.getElementById('toast-msg').textContent = msg;
            toast.style.transform = 'translateY(0)';
            setTimeout(() => toast.style.transform = 'translateY(128px)', 3000);
        }