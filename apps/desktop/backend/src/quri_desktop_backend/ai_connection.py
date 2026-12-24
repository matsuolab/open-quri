"""AI への接続。ChatGPT のプランか OpenAI の API キーの、どちらか 1 つを使う"""

from collections.abc import Awaitable, Callable
from typing import Literal

from pydantic_ai.exceptions import UserError
from pydantic_ai.models import Model
from pydantic_ai.models.openai import OpenAIResponsesModel
from pydantic_ai.providers.openai_chatgpt import OpenAIChatGPTCredentials, OpenAIChatGPTProvider
from quri_chat_core.domain.model_policy import ModelPolicy
from quri_chat_core.infrastructure.agent_factory import create_openai_model
from quri_chat_core.infrastructure.config import OpenAICredentials

from quri_desktop_backend.credentials import ChatGPTCredentialStore

ConnectionKind = Literal["chatgpt", "api_key"]


class AIConnection:
    def __init__(
        self,
        *,
        model_name: str,
        chatgpt: ChatGPTCredentialStore,
        read_api_key: Callable[[], Awaitable[str | None]],
        write_api_key: Callable[[str | None], None],
    ) -> None:
        self._model_name = model_name
        self._chatgpt = chatgpt
        self._read_api_key = read_api_key
        self._write_api_key = write_api_key
        self._chatgpt_model = self._create_chatgpt_model()

    def _create_chatgpt_model(self) -> Model:
        """1 回のサインインの間は同じものを使う（1 回しか使えない更新用トークンの取り直しを、順に行わせるため）

        provider は資格情報を一度しか読まない。サインインし直したときに作り直さないと、前のアカウントで答え続ける。
        """
        return OpenAIResponsesModel(
            self._model_name, provider=OpenAIChatGPTProvider(credential_source=self._chatgpt)
        )

    async def kind(self) -> ConnectionKind | None:
        if await self._read_api_key() is not None:
            return "api_key"
        credentials = await self._chatgpt.find()
        if credentials is not None and credentials.plan_usage_granted:
            return "chatgpt"
        return None

    async def model(self) -> Model:
        """いまの接続で答えるモデル"""
        api_key = await self._read_api_key()
        if api_key is not None:
            return create_openai_model(
                ModelPolicy(answer_agent_model_name=self._model_name),
                OpenAICredentials(api_key=api_key),
            )
        if await self.kind() is None:
            raise UserError("AI に接続していません。準備画面で接続してください。")
        return self._chatgpt_model

    async def use_chatgpt(self, credentials: OpenAIChatGPTCredentials) -> None:
        await self._chatgpt.save(credentials)
        self._chatgpt_model = self._create_chatgpt_model()
        # プランの利用を許可しなかったときは、使えている API キーを残す
        if credentials.plan_usage_granted:
            self._write_api_key(None)

    def use_api_key(self, api_key: str) -> None:
        self._write_api_key(api_key)
        self._chatgpt.delete()

    def disconnect(self) -> None:
        self._write_api_key(None)
        self._chatgpt.delete()
