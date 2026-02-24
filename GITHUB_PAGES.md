# GitHub Pages で公開する手順

## 1. GitHub で新しいリポジトリを作る

1. [GitHub](https://github.com) にログイン
2. 右上の **「+」→「New repository」**
3. 次のように設定：
   - **Repository name**: `ProjectMock`（または好きな名前。例: `workmatch-mock`）
   - **Public** を選択
   - **「Add a README file」はチェックしない**（ローカルに既にあるため）
4. **「Create repository」** をクリック
5. 作成後、表示される **リポジトリのURL** をコピー  
   例: `https://github.com/あなたのユーザー名/ProjectMock.git`

---

## 2. ローカルで Git を初期化してプッシュする

ターミナル（または Cursor のターミナル）で、**ProjectMock フォルダ**に移動してから実行します。

```bash
cd /Users/kokoro/Desktop/ProjectMock
```

すでに `git init` と最初のコミットが済んでいる場合は、以下だけ実行してください。

```bash
# リモートを追加（URLはあなたのリポジトリに書き換え）
git remote add origin https://github.com/あなたのユーザー名/ProjectMock.git

# メインブランチの名前を確認（main でなければ branch -M main は不要）
git branch -M main

# プッシュ
git push -u origin main
```

**まだ Git を初期化していない場合**は、上に加えて最初に以下を実行：

```bash
git init
git add .
git commit -m "Initial commit: WorkMatch mockup"
```

その後、`git remote add origin ...` から順に実行します。

---

## 3. GitHub Pages を有効にする

1. GitHub のリポジトリページで **「Settings」** をクリック
2. 左メニューで **「Pages」** をクリック
3. **「Build and deployment」** の **Source** で **「Deploy from a branch」** を選択
4. **Branch** で `main`（または使っているブランチ）を選び、フォルダは **`/ (root)`** のまま
5. **「Save」** をクリック

---

## 4. 公開 URL を確認する

1. 少し待つ（1〜2分程度）
2. 同じ **Settings → Pages** の上部に、緑のメッセージで URL が表示されます  
   例: **`https://あなたのユーザー名.github.io/ProjectMock/`**
3. その URL をブラウザで開くと、WorkMatch のトップページが表示されます

---

## 注意点

- **URL にリポジトリ名が含まれる場合**  
  `https://ユーザー名.github.io/ProjectMock/` のように **末尾のスラッシュ `/` 付き**でアクセスすると、`index.html` が正しく表示されます。
- リンクが `index.html` や `job-detail.html` のように **相対パス**なので、GitHub Pages 上でもそのまま動作します。
- 更新したときは、以下で再プッシュすると反映されます：
  ```bash
  git add .
  git commit -m "説明メッセージ"
  git push
  ```
