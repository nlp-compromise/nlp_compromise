import nlp from 'compromise'
import two from 'compromise/two'

const swapped = nlp('the cat sleeps').swap('cat', 'dog')
swapped.nouns().toPlural()
swapped.verbs().toPastTense()
swapped.sentences()
swapped.contractions().expand()
swapped.swap('sleep', 'walk').nouns()

const guarded = nlp('i walk the walk').swap('walk', 'run', '#Verb')
guarded.verbs()

const fromContractions = nlp("we're ready").contractions().swap('be', 'seem')
fromContractions.nouns()

// a swapped match is a plain view, without the caller's selection methods
// @ts-expect-error
nlp('the cat').nouns().swap('cat', 'dog').toPlural()

const twoSwapped = two('the cat sleeps').swap('cat', 'dog')
twoSwapped.confidence()
twoSwapped.swap('dog', 'bird').contractions()
// @ts-expect-error
twoSwapped.nouns()

void [swapped, guarded, fromContractions, twoSwapped]
