// AI に読ませる手元のフォルダ（設定画面）
function folderItem(folder: string): HTMLLIElement {
  const item = document.createElement("li");
  const name = document.createElement("strong");
  name.textContent = folder.split(/[\\/]/).findLast(Boolean) ?? folder;
  const fullPath = document.createElement("span");
  fullPath.className = "url";
  fullPath.textContent = folder;
  fullPath.title = folder;
  const texts = document.createElement("div");
  texts.append(name, fullPath);
  const remove = document.createElement("button");
  remove.type = "button";
  remove.textContent = "外す";
  remove.setAttribute("aria-label", `${folder}を外す`);
  remove.addEventListener("click", () => void run(remove, () => bridge.removeFolder(folder)));
  item.append(texts, remove);
  return item;
}

function renderFolders(folders: string[]): void {
  element("folder-list").replaceChildren(...folders.map(folderItem));
  element("folder-list").hidden = folders.length === 0;
}

onClick("add-folder", () => bridge.addFolder());
