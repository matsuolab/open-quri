import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Suspense } from 'react'
import { ErrorBoundary } from 'react-error-boundary'
import { QueryClient, QueryClientProvider, useSuspenseQuery } from '@tanstack/react-query'
import ErrorFallback from './ErrorFallback'

describe('ErrorFallback', () => {
  it('TypeErrorの場合にネットワークエラーメッセージを表示する', () => {
    const resetFn = vi.fn()
    render(<ErrorFallback error={new TypeError('Failed to fetch')} resetErrorBoundary={resetFn} />)

    expect(screen.getByText('エラーが発生しました')).toBeInTheDocument()
    expect(
      screen.getByText('サーバーに接続できませんでした。ネットワーク接続を確認してください。')
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '再試行' })).toBeInTheDocument()
  })

  it('TypeError以外のErrorの場合に汎用エラーメッセージを表示する', () => {
    const resetFn = vi.fn()
    render(<ErrorFallback error={new Error('何かのエラー')} resetErrorBoundary={resetFn} />)

    expect(screen.getByText('エラーが発生しました')).toBeInTheDocument()
    expect(screen.getByText('予期しないエラーが発生しました。')).toBeInTheDocument()
  })

  it('APIのCourse not foundエラーの場合にコースが見つからないメッセージを表示する', () => {
    const resetFn = vi.fn()
    render(<ErrorFallback error={{ detail: 'Course not found' }} resetErrorBoundary={resetFn} />)

    expect(screen.getByText('エラーが発生しました')).toBeInTheDocument()
    expect(screen.getByText('コースが見つかりませんでした。')).toBeInTheDocument()
  })

  it('APIのCourse not foundエラー（スラッグ付き）の場合も同様にマッチする', () => {
    const resetFn = vi.fn()
    render(
      <ErrorFallback error={{ detail: 'Course not found: xxxxx' }} resetErrorBoundary={resetFn} />
    )

    expect(screen.getByText('コースが見つかりませんでした。')).toBeInTheDocument()
  })

  it('APIのLecture not foundエラーの場合に講義が見つからないメッセージを表示する', () => {
    const resetFn = vi.fn()
    render(<ErrorFallback error={{ detail: 'Lecture not found' }} resetErrorBoundary={resetFn} />)

    expect(screen.getByText('講義が見つかりませんでした。')).toBeInTheDocument()
  })

  it('APIのProject not foundエラーの場合にプロジェクトが見つからないメッセージを表示する', () => {
    render(<ErrorFallback error={{ detail: 'Project not found' }} resetErrorBoundary={vi.fn()} />)

    expect(screen.getByText('プロジェクトが見つかりませんでした。')).toBeInTheDocument()
  })

  it('APIの未知のエラーの場合にサーバーエラーメッセージを表示する', () => {
    const resetFn = vi.fn()
    render(
      <ErrorFallback error={{ detail: 'Internal server error' }} resetErrorBoundary={resetFn} />
    )

    expect(screen.getByText('エラーが発生しました')).toBeInTheDocument()
    expect(
      screen.getByText('サーバーでエラーが発生しました。しばらくしてからお試しください。')
    ).toBeInTheDocument()
  })

  it('非Errorオブジェクトの場合に汎用エラーメッセージを表示する', () => {
    const resetFn = vi.fn()
    render(<ErrorFallback error={'string error'} resetErrorBoundary={resetFn} />)

    expect(screen.getByText('予期しないエラーが発生しました。')).toBeInTheDocument()
  })

  it('再試行ボタンをクリックすると resetErrorBoundary が呼ばれる', async () => {
    const user = userEvent.setup()
    const resetFn = vi.fn()
    render(<ErrorFallback error={new Error('テストエラー')} resetErrorBoundary={resetFn} />)

    await user.click(screen.getByRole('button', { name: '再試行' }))

    expect(resetFn).toHaveBeenCalledTimes(1)
  })

  it('データの取得に失敗したあと、再試行すると取り直して中身を表示する', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
    const load = vi.fn().mockRejectedValueOnce({ detail: 'unavailable' }).mockResolvedValue('中身')
    function Content() {
      return <p>{useSuspenseQuery({ queryKey: ['content'], queryFn: load, retry: false }).data}</p>
    }
    render(
      <QueryClientProvider client={new QueryClient()}>
        <ErrorBoundary FallbackComponent={ErrorFallback}>
          <Suspense fallback={null}>
            <Content />
          </Suspense>
        </ErrorBoundary>
      </QueryClientProvider>
    )

    await userEvent.click(await screen.findByRole('button', { name: '再試行' }))

    expect(await screen.findByText('中身')).toBeInTheDocument()
    consoleError.mockRestore()
  })
})
