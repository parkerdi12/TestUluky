import { test, expect, Response } from "@playwright/test";
import data from "./test-data.json";
import * as dotenv from "dotenv";
import { PaymentPage } from "./payment-page.po";
dotenv.config();

test.describe("Платежная форма: валидация лимитов", () => {
  let paymentPage: PaymentPage;

  test.beforeEach(async ({ page }) => {
    paymentPage = new PaymentPage(page);
    await paymentPage.login(
      process.env.USER_EMAIL!,
      data.otp,
      process.env.USER_PASS!,
    );
  });

  test("Кейс 1: Отображение ошибки при вводе суммы ниже минимальной", async ({
    page,
  }) => {
    await page.goto(data.endpoints.paymentPage);

    await paymentPage.fillPayment(data.payment.currency, data.payment.amount);

    await expect(paymentPage.errorHint).toBeVisible();
    await expect(paymentPage.errorHint).toContainText(data.payment.errorMsg);

    await expect(paymentPage.continueBtn).toBeDisabled();
  });

  test("Кейс 2: Расчет финальной суммы (сверка с API)", async ({ page }) => {
    await page.goto(data.endpoints.paymentPage);

    // Ловим ответ от сервера
    const responsePromise = page.waitForResponse(
      (r: Response) =>
        r.url().includes("/v1/payment/calculate/amount") && r.status() === 200,
    );

    await paymentPage.fillPayment("CNY", "20000");

    const response = await responsePromise;
    const { payload } = await response.json();

    // Проверяем наличие заголовков на странице
    await expect(page.getByText("Комиссия")).toBeVisible();
    await expect(page.getByText("ИТОГО к оплате")).toBeVisible();

    // Подготовка данных из API для сверки (форматирование с пробелами)
    const expectedFee = payload.feeAmount
      .toLocaleString("ru-RU")
      .replace(/\s/g, " ");
    const expectedTotal = payload.totalAmountSend
      .toLocaleString("ru-RU")
      .replace(/\s/g, " ");

    // Просто проверяем, что отформатированные суммы присутствуют в тексте страницы
    await expect(page.locator(".conversion-fee")).toContainText(expectedFee);
    await expect(page.locator(".total-amount")).toContainText(expectedTotal);

    await expect(paymentPage.errorHint).not.toBeVisible();
  });
});
