import { motion } from "motion/react";
import { Leaf, Zap, Shield, ArrowRight, Instagram, Linkedin, Twitter, CheckCircle2 } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen selection:bg-secondary selection:text-primary">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-off-white/80 backdrop-blur-md border-b border-soft-green/20">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <Leaf className="text-secondary w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight text-primary">Nature Fácil</span>
          </div>
          <div className="hidden md:flex items-center gap-10">
            <a href="#beneficios" className="text-sm font-medium hover:text-secondary transition-colors">Benefícios</a>
            <a href="#nitro" className="text-sm font-medium hover:text-nitro-orange transition-colors">Linha NITRO</a>
            <a href="#produtos" className="text-sm font-medium hover:text-secondary transition-colors">Produtos</a>
            <button className="bg-primary text-off-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-primary/90 transition-all">
              Começar Agora
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-24 px-6 overflow-hidden bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-soft-green/10 via-transparent to-transparent">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-soft-green/20 rounded-full text-primary text-xs font-bold uppercase tracking-widest mb-6">
              <Zap className="w-3 h-3" />
              Potência Natural
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-primary leading-[1.1] mb-8">
              Transformando o <span className="text-secondary">natural</span> em potência.
            </h1>
            <p className="text-lg md:text-xl text-text-base/70 font-light leading-relaxed mb-10 max-w-lg">
              Simplificamos o acesso à alta performance unindo a força da natureza com a precisão da tecnologia. Resultados reais, sem complicações.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-secondary text-primary px-8 py-4 rounded-full text-lg font-bold hover:scale-105 transition-transform flex items-center justify-center gap-2">
                Ver Produtos <ArrowRight className="w-5 h-5" />
              </button>
              <button className="border-2 border-primary text-primary px-8 py-4 rounded-full text-lg font-bold hover:bg-primary hover:text-off-white transition-all">
                Nossa Missão
              </button>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square bg-soft-green rounded-[40px] overflow-hidden relative z-10 shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1000" 
                alt="Nature and Tech" 
                className="w-full h-full object-cover mix-blend-multiply opacity-80"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-secondary/30 rounded-full blur-3xl -z-0"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-0"></div>
          </motion.div>
        </div>
      </section>

      {/* Linha NITRO Section (New from PDF) */}
      <section id="nitro" className="py-24 px-6 bg-text-base text-off-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-full h-full opacity-10 pointer-events-none">
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-black text-white/5 whitespace-nowrap uppercase tracking-tighter">
             NITRO
           </div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="h-[2px] w-12 bg-nitro-orange"></div>
                <span className="text-nitro-orange font-bold tracking-[0.2em] uppercase text-sm">Linha NITRO</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-black italic mb-8 tracking-tighter">
                NITR<span className="text-nitro-orange">O</span>
              </h2>
              <p className="text-xl text-soft-green/60 font-light leading-relaxed mb-10">
                Performance de laboratório com a segurança da natureza. Desenvolvida para ampliar o potencial humano com foco em energia, consistência e intensidade.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-8 mb-12">
                <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                  <div className="w-10 h-10 bg-nitro-blue rounded-lg flex items-center justify-center mb-4">
                    <Zap className="text-white w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-nitro-blue mb-2 uppercase tracking-wide">NITRO Homem</h4>
                  <p className="text-sm text-soft-green/40">Foco em força muscular e resistência prolongada.</p>
                </div>
                <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
                  <div className="w-10 h-10 bg-nitro-pink rounded-lg flex items-center justify-center mb-4">
                    <Zap className="text-white w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-nitro-pink mb-2 uppercase tracking-wide">NITRO Mulher</h4>
                  <p className="text-sm text-soft-green/40">Equilíbrio hormonal e vitalidade metabólica.</p>
                </div>
              </div>
              
              <button className="bg-nitro-orange text-white px-10 py-5 rounded-full text-xl font-black italic hover:scale-105 transition-transform flex items-center gap-3">
                EXPERIMENTE GRÁTIS <ArrowRight className="w-6 h-6" />
              </button>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="aspect-[4/5] bg-gradient-to-br from-nitro-orange/20 to-transparent rounded-[40px] overflow-hidden relative">
                <img 
                  src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=1000" 
                  alt="Nitro Performance" 
                  className="w-full h-full object-cover mix-blend-overlay"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-text-base via-transparent to-transparent"></div>
                <div className="absolute bottom-10 left-10 right-10">
                  <div className="flex items-center gap-2 text-nitro-orange mb-2">
                    <CheckCircle2 className="w-5 h-5" />
                    <span className="text-xs font-bold uppercase tracking-widest">Aprovado em Laboratório</span>
                  </div>
                  <p className="text-2xl font-bold italic">Resultados sustentáveis e aplicáveis ao dia a dia.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="beneficios" className="py-24 bg-primary text-off-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Por que Nature Fácil?</h2>
            <p className="text-soft-green max-w-2xl mx-auto font-light">
              Equilíbrio perfeito entre o orgânico e o estruturado para entregar o máximo de resultado.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { 
                icon: Leaf, 
                title: "Pureza Absoluta", 
                desc: "Ingredientes selecionados diretamente da fonte, mantendo sua integridade biológica." 
              },
              { 
                icon: Zap, 
                title: "Alta Performance", 
                desc: "Tecnologia de ponta para extrair o máximo de cada componente natural." 
              },
              { 
                icon: Shield, 
                title: "Segurança Técnica", 
                desc: "Processos rigorosos que garantem a precisão e a eficácia de cada produto." 
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                viewport={{ once: true }}
                className="p-8 rounded-3xl border border-soft-green/10 hover:bg-soft-green/5 transition-colors group"
              >
                <div className="w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <item.icon className="text-primary w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-soft-green/70 leading-relaxed font-light">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="produtos" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold text-primary mb-4">Produtos em Destaque</h2>
              <p className="text-text-base/60 font-light">A ciência do natural aplicada ao seu dia a dia.</p>
            </div>
            <button className="text-primary font-bold flex items-center gap-2 hover:gap-4 transition-all">
              Ver catálogo completo <ArrowRight className="w-5 h-5" />
            </button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Essência Vital", price: "R$ 189,00", category: "Energia", img: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=600" },
              { name: "Complexo Bio", price: "R$ 245,00", category: "Recuperação", img: "https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&q=80&w=600" },
              { name: "Sinergia Tech", price: "R$ 312,00", category: "Performance", img: "https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?auto=format&fit=crop&q=80&w=600" }
            ].map((product, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white rounded-[32px] overflow-hidden shadow-sm border border-soft-green/10"
              >
                <div className="aspect-[4/5] relative overflow-hidden">
                  <img 
                    src={product.img} 
                    alt={product.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-primary">
                    {product.category}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold text-primary mb-2">{product.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-medium text-text-base/80">{product.price}</span>
                    <button className="w-10 h-10 bg-soft-green/20 rounded-full flex items-center justify-center hover:bg-secondary transition-colors">
                      <ArrowRight className="w-5 h-5 text-primary" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto bg-secondary rounded-[48px] p-12 md:p-24 text-center relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold text-primary mb-8 max-w-3xl mx-auto">
              Pronto para elevar sua performance?
            </h2>
            <p className="text-primary/70 text-lg mb-12 max-w-xl mx-auto font-light">
              Junte-se a milhares de pessoas que já simplificaram seu acesso ao melhor que a natureza pode oferecer.
            </p>
            <button className="bg-primary text-off-white px-10 py-5 rounded-full text-xl font-bold hover:scale-105 transition-transform shadow-xl">
              Experimentar Nature Fácil
            </button>
          </div>
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent"></div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-off-white pt-24 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-16 mb-20">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                  <Leaf className="text-secondary w-6 h-6" />
                </div>
                <span className="text-2xl font-bold tracking-tight">Nature Fácil</span>
              </div>
              <p className="text-soft-green/60 max-w-sm font-light leading-relaxed mb-8">
                Unindo a força da natureza e a precisão da tecnologia para simplificar o acesso à performance humana.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full border border-soft-green/20 flex items-center justify-center hover:bg-secondary hover:border-secondary transition-all">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full border border-soft-green/20 flex items-center justify-center hover:bg-secondary hover:border-secondary transition-all">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 rounded-full border border-soft-green/20 flex items-center justify-center hover:bg-secondary hover:border-secondary transition-all">
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-8">Navegação</h4>
              <ul className="space-y-4 text-soft-green/60 font-light">
                <li><a href="#" className="hover:text-secondary transition-colors">Benefícios</a></li>
                <li><a href="#" className="hover:text-secondary transition-colors">Produtos</a></li>
                <li><a href="#" className="hover:text-secondary transition-colors">Sobre Nós</a></li>
                <li><a href="#" className="hover:text-secondary transition-colors">Contato</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-8">Legal</h4>
              <ul className="space-y-4 text-soft-green/60 font-light">
                <li><a href="#" className="hover:text-secondary transition-colors">Privacidade</a></li>
                <li><a href="#" className="hover:text-secondary transition-colors">Termos de Uso</a></li>
                <li><a href="#" className="hover:text-secondary transition-colors">Cookies</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-soft-green/10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-soft-green/40 font-light">
            <p>© 2026 Nature Fácil. Todos os direitos reservados.</p>
            <p>Desenvolvido com precisão tecnológica.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
