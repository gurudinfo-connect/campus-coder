from pathlib import Path
import json
from tempfile import TemporaryDirectory

with TemporaryDirectory() as folder:
    path = Path(folder) / 'progress.json'
    data = {'student': 'Anu', 'completed': 3}
    with path.open('w', encoding='utf-8') as file:
        json.dump(data, file)
    with path.open('r', encoding='utf-8') as file:
        saved = json.load(file)
    print(saved['student'], saved['completed'])
    print(path.exists())
