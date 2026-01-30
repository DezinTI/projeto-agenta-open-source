# 🎨 Tattoo Studio Template - Guia Rápido

## 🚀 Setup Imediato (5 minutos)

### 1. Personalizar Nome
Abra `index.html` e altere:
```html
<h1 class="hero-title">Seu Nome Aqui</h1>
```

### 2. Configurar Contato
Em `script.js`, procure e altere:
```javascript
const contactInfo = 'Configure seu método de contato aqui';
```

### 3. Adicionar Suas Fotos
- Coloque suas tatuagens na pasta `imgs/`
- Em `script.js`, edite o array `portfolioImages`:
```javascript
{ id: 1, category: 'floral', title: 'Minha Tattoo', image: 'imgs/minha-foto.jpg' }
```

### 4. Atualizar Endereço
No `index.html`:
```html
<option value="estudio">📍 Studio - Seu Endereço Aqui</option>
```

### 5. Personalizar Cupons (Opcional)
Em `script.js`, edite os cupons genéricos:
```javascript
const VALID_COUPONS = {
    'CUPOM1': { discount: 5, description: '5% de desconto' },
    'CUPOM2': { discount: 10, description: '10% de desconto' }
};
```

## 📱 Como Funciona

### Sistema de Agendamento:
1. **Preenche formulário** → Gera mensagem formatada
2. **Modal aparece** → Usuário copia a mensagem  
3. **Envia manual** → WhatsApp, Instagram, email, etc.
4. **100% offline** → Funciona sem internet!

### Cupons Disponíveis:
- `CUPOM1` → 5% de desconto
- `CUPOM2` → 10% de desconto  
- `PROMO5` → 5% de desconto
- `PROMO10` → 10% de desconto

---

## 🎨 Personalização Avançada

### Cores
Em `styles.css`:
```css
:root {
    --secondary-color: #8e44ad; /* Cor principal */
}
```

### Categorias Disponíveis
- cybertribal, fineline, escrita, fechamento
- floral, realismo, oldschool, outros

---

**É isso! Template pronto para seu negócio de tattoos.** 🎯
