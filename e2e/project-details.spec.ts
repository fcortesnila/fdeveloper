import { expect, test } from '@playwright/test'

test('visitors can open a project article from the project list and return', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: 'Projects' }).click()

  await expect(page).toHaveURL(/#\/projects$/)
  await page.getByRole('link', { name: 'Read project details' }).first().click()

  await expect(page).toHaveURL(/#\/projects\/avian-vet$/)
  await expect(page.getByRole('heading', { name: 'Avian Vet', level: 1 })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'What works' })).toBeVisible()
  await expect(page.getByText('Starter prototype; scheduling is not implemented, and it is not deployed or clinically validated.')).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Verification' })).toBeVisible()
  await expect(page.getByRole('complementary', { name: 'Project details' })).toContainText('Docker Compose')

  await page.getByRole('link', { name: /all projects/i }).click()
  await expect(page).toHaveURL(/#\/projects$/)
  await expect(page.getByRole('heading', { name: 'Selected projects & experiments.' })).toBeVisible()
})

test('project articles load directly from their hash route', async ({ page }) => {
  await page.goto('/#/projects/basic-phone-directory-api')

  await expect(page.getByRole('heading', { name: 'Basic Phone Directory API', level: 1 })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'An optional agent workflow' })).toBeVisible()
})

test('the RAG API project page describes retrieval and source passages', async ({ page }) => {
  await page.goto('/#/projects/fastapi-rag-api')

  await expect(page.getByRole('heading', { name: 'FastAPI RAG API', level: 1 })).toBeVisible()
  await expect(page.getByRole('heading', { name: 'Answers with inspectable sources' })).toBeVisible()
  await expect(page.getByRole('complementary', { name: 'Project details' })).toContainText('ChromaDB')
  await expect(page.getByRole('article').getByRole('link', { name: 'Review source & RAG API scope' })).toHaveAttribute('href', 'https://github.com/fcortesnila/rag-api')
})
