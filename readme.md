1. Спектакли (plays.json)
Каждый объект спектакля содержит следующие типы данных:

id: string — уникальный идентификатор.

title: string — название спектакля.

durationMinutes: number — длительность в минутах.

isPremiere: boolean — является ли спектакль премьерой.

nextPerformance: Date string — дата и время следующего показа.

genres: Array — список жанров.

2. Актеры (actors.json)
Объект актера включает:

id: string — уникальный идентификатор.

fullName: string — ФИО актера.

experienceYears: number — стаж работы (в годах).

isInStaff: boolean — находится ли в штате театра.

birthDate: Date string — дата рождения.

awards: Array — список наград и званий.