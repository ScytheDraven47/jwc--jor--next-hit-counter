import { readFile, writeFile } from '../helpers/file-helpers'

const DATABASE_PATH = '/src/database.json'

function HitCounter() {
	const fileData = JSON.parse(readFile(DATABASE_PATH))
	let hits = fileData?.hits || 0

	hits += 1

	writeFile(DATABASE_PATH, JSON.stringify({ ...fileData, hits }))

	return hits
}

export default HitCounter
