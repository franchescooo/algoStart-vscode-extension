import * as vscode from 'vscode';
import * as fs from 'fs';
import * as path from 'path';

export function activate(context: vscode.ExtensionContext) {
	// Функция запускаемая при активации(включении) расширения
	
  let disposable = vscode.commands.registerCommand('algostart.to', async (args) => {
    /* 
			Регистрируемая команда "to"
			Принимает один аргумент {letter} — буква латинского алфавита
			и создаёт в текущем рабочем пространстве
			все файлы начиная с a.cpp до {letter}.cpp
		*/


		let userLetter = 'e';

		if (args) {
			userLetter = args[0];
		} else {
			const result = await vscode.window.showInputBox({
				prompt: "Введите латинскую букву названия последней задачи, чтобы создать файлы .cpp для всех задач",
				placeHolder: ""
			});
			if (result) userLetter = result;
		}

		if (!userLetter || !/^[a-zA-Z]$/i.test(userLetter)) {
			vscode.window.showErrorMessage('Введите одну букву латинского алфавита. (прим. algostart.to d)');
			return;
		}


    const workspaceFolders = vscode.workspace.workspaceFolders;
    if (!workspaceFolders) {
      vscode.window.showErrorMessage('Не открыта рабочая папка');
      return;
    }

    const workspacePath = workspaceFolders[0].uri.fsPath;


		const startLetter = 'a'.charCodeAt(0);
		const lastLetter = userLetter.toLowerCase().charCodeAt(0);

		for (let i = startLetter; i <= lastLetter; ++i) {
			const currentLetter = String.fromCharCode(i);
			const fileName = `${currentLetter}.cpp`
			const filePath = path.join(workspacePath, fileName);

			fs.writeFile(filePath, '', (err) => {
				if (err) {
					vscode.window.showErrorMessage(`Ошибка при создании файла ${err.message}`);
					return;
				}
			});
		}
  });

  context.subscriptions.push(disposable);
}

export function deactivate() {}
