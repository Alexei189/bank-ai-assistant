export interface BankProduct {
    id: string;
    name: string;
    description: string;
    interestRate: number | null;
    currency: string;
    conditions: string[];
  }
  
  export const products: BankProduct[] = [
    {
      id: "savings-account",
      name: "Накопительный счёт",
      description: "Демонстрационный накопительный счёт",
      interestRate: 5.5,
      currency: "EUR",
      conditions: [
        "Минимальный остаток: 100 EUR",
        "Пополнение разрешено",
        "Частичное снятие разрешено"
      ]
    },
    {
      id: "debit-card",
      name: "Дебетовая карта",
      description: "Демонстрационная дебетовая карта",
      interestRate: null,
      currency: "EUR",
      conditions: [
        "Ежемесячное обслуживание: 0 EUR",
        "Оплата покупок",
        "Снятие наличных"
      ]
    },
    {
      id: "consumer-loan",
      name: "Потребительский кредит",
      description: "Демонстрационный потребительский кредит",
      interestRate: 12.9,
      currency: "EUR",
      conditions: [
        "Сумма и срок зависят от заявки",
        "Необходима проверка платёжеспособности"
      ]
    }
  ];