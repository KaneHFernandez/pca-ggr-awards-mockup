export type BoardRole = {
  title: string;
  /** Newest first. */
  members: { year: string; name: string }[];
};

/**
 * One officer per line: `year | name`. Lists are copied as published and shown newest first.
 */
function parse(list: string) {
  return list
    .trim()
    .split("\n")
    .map((line) => {
      const [year, name = ""] = line.split("|").map((part) => part.trim());
      // The source lists "none" for years before a role existed.
      return { year, name: name === "none" ? "(none)" : name };
    })
    .map((member, index) => ({ member, index }))
    .sort((a, b) => Number(b.member.year) - Number(a.member.year) || a.index - b.index)
    .map(({ member }) => member);
}

export const boardRoles: BoardRole[] = [
  {
    title: "President",
    members: parse(`
1960 | Perc Bliss
1961 | Perc Bliss
1962 | Ron Skillings
1963 | Ron Skillings
1964 | Paul Scott
1965 | Paul Scott
1966 | Frank Granata
1967 | Stu Grannis
1968 | Dwight Mitchell
1969 | Dave Hancock
1970 | Dave Hancock
1971 | Chuck Tracy
1972 | Dick Osgood
1973 | Bob Garretson
1974 | John Clever
1975 | Jim Fleming
1976 | Ray Blow
1977 | Gary Evans
1978 | Glenn Hills
1979 | Sandi Candlin
1980 | Bill Patton
1981 | Sonja Blow
1982 | Al Berens
1983 | Ted Atlee
1984 | Ted Atlee
1985 | Terry Zaccone
1986 | Sharon Neidel
1987 | Sharon Neidel
1988 | Michael Lommatzsch
1989 | Valerie Blanchard
1990 | Terry Zaccone
1991 | Terry Zaccone
1992 | James Ohl
1993 | James Ohl
1994 | David Kimes
1995 | David Kimes
1996 | Sharon Neidel
1997 | James Ohl
1998 | Larry Sharp
1999 | Lloyd DeMartini
2000 | Lloyd DeMartini
2001 | Larry Sharp
2002 | James Ohl
2003 | James Ohl
2004 | Bill Benz
2005 | Bill Benz
2006 | Claude Leglise
2007 | Claude Leglise
2008 | William Dally
2009 | William Dally
2010 | John Celona
2011 | John Celona
2012 | John Celona
2013 | John Celona
2014 | Richard French
2015 | Richard French
2016 | Andrew Forrest
2017 | Andrew Forrest
2018 | Brad Kellett
2019 | John Celona
2020 | John Celona
2021 | John Celona/Ed Hunter
2022 | Ed Hunter
2023 | Ed Hunter
2024 | Howard Yao
`),
  },
  {
    title: "Vice President",
    members: parse(`
1960 | Al Capurro
1961 | Al Capurro
1962 | Burt Propp
1963 | Burt Propp
1964 | Larry Mowrey
1965 | Frank Granata
1966 | Dave Hancock
1967 | Dick Osgood
1968 | Gordon Knight
1969 | Arlen Riggs
1970 | Chuck Tracy
1971 | Linda Mitchell
1972 | Gary Evans
1973 | Marge Green
1974 | Ron Ferreira
1975 | Susie Atlee
1976 | Pat Walden
1977 | Chuck Tracy
1978 | Rebecca Newlin
1979 | Marge Forster
1980 | Barbara Lateer
1981 | Donna Trefz
1982 | Bill Patton
1983 | Nick Kelez
1984 | Janet Buck
1985 | Felix Oramas
1986 | Jack Kuhn
1987 | Ken Mason
1988 | Valerie Blanchard
1989 | Michael Lommatzsch
1990 | James Ohl
1991 | David Kimes
1992 | Paul Seidel
1993 | Larry Sharp
1994 | Rebecca Newlin
1995 | Bill Lusk
1996 | Bill Lusk
1997 | Larry Sharp
1998 | James Ohl
1999 | Tim Gallen
2000 | Tim Gallen/James Ohl
2001 | James Ohl
2002 | Larry Sharp
2003 | Jeff Williams
2004 | Jeff Williams
2005 | Susan Angebranndt
2006 | Susan Angebranndt
2007 | Robert Murillo
2008 | Robert Murillo
2009 | Robert Murillo
2010 | Robert Murillo
2011 | Paul Larson
2012 | Paul Larson
2013 | Paul Larson
2014 | Paul Larson
2015 | Andrew Forrest
2016 | Michael Griffin
2017 | Michael Griffin
2018 | Michael Griffin
2019 | Michael Griffin
2020 | Michael Griffin/Brian Emmett
2021 | Scott Kalkin
2022 | Scott Kalkin
2023 | Brad Zucroff
2024 | Brad Zucroff
`),
  },
  {
    title: "Secretary",
    members: parse(`
1960 | Joan Propp
1961 | Joan Propp
1962 | Gloria Sheldon
1963 | Gloria Sheldon
1964 | Bill Arnet
1965 | John Jensen
1966 | Dwight Mitchell
1967 | Brian Carleton
1968 | Brian Carleton
1969 | Jack Tedford
1970 | Linda Mitchell
1971 | Dick Spear
1972 | Bob Garretson
1973 | Gary Evans
1974 | Steve Kirby
1975 | Dwight Mitchell
1976 | Len Petersen
1977 | Bruce Anderson
1978 | Bruce Anderson
1979 | Bill Patton
1980 | Brooks Thiele
1981 | Barbara Berens/Bruce Anderson
1982 | Bruce Anderson
1983 | Michael Lommatzsch
1984 | Sue Wise
1985 | Dennis Winter
1986 | Karen Hawkins
1987 | Barbara Cummings
1988 | Karen Neidel
1989 | Kathryn McVean
1990 | Sharon Neidel
1991 | Al Berens
1992 | Snookie Arolla
1993 | Teresa Lommatzsch
1994 | Pattie DeMartini
1995 | Pattie DeMartini/Anne Del Villano
1996 | Anne Del Villano
1997 | Marianne Gardner
1998 | Marianne Gardner
1999 | Lori Hageman
2000 | Lori Hageman
2001 | Louise Sousoures
2002 | Louise Sousoures
2003 | Louise Sousoures
2004 | Andrew Forrest
2005 | Andrew Forrest
2006 | Laura Mercier
2007 | Laura Mercier
2008 | John Celona
2009 | John Celona
2010 | Bill Benz
2011 | Richard French
2012 | Richard French
2013 | Bill Benz
2014 | Bill Benz
2015 | Bill Benz
2016 | Cheryl Klein
2017 | Brian Emmett
2018 | Brian Emmett
2019 | Brian Emmett
2020 | Brian Emmett/Howard Yao
2021 | Howard Yao
2022 | Melinda Lin
2023 | Melinda Lin
2024 | Eric Wilson
`),
  },
  {
    title: "Treasurer",
    members: parse(`
1960 | P. Trothl
1961 | B. Sutherlin
1962 | Ed Loring
1963 | Ed Loring
1964 | Bob Lewis
1965 | Dave Hancock
1966 | John Jensen
1967 | Don Lollich
1968 | Lou Marable
1969 | Barbara Rose
1970 | Burt Propp
1971 | Paul Scott
1972 | Paul Scott
1973 | Burt Propp
1974 | Marge Green
1975 | Sharon Neidel
1976 | Bill Patton
1977 | John Clever
1978 | Sandi Candlin
1979 | Bob Buckthal
1980 | Barbara Berens
1981 | Ted Atlee
1982 | Liz Stiffler
1983 | John Clever
1984 | Sharon Trethan
1985 | Sharon Trethan
1986 | Michael Lommatzsch
1987 | James Ohl
1988 | James Ohl
1989 | Brian Suen
1990 | Brian Suen
1991 | Gerry Brown
1992 | Gerry Brown
1993 | Lori Gallen/Gerry Brown
1994 | Steve Group
1995 | Steve Group
1996 | Bob Norwood
1997 | Carolyn Lusk
1998 | Carolyn Lusk
1999 | Mike Bernamonti
2000 | Mike Bernamonti
2001 | Sharon Neidel
2002 | Sharon Neidel/Ken Park
2003 | Ken Park
2004 | Claude Leglise
2005 | Claude Leglise
2006 | Tracey Morris
2007 | Tracey Morris
2008 | Bill Benz
2009 | Bill Benz
2010 | Linda Adams
2011 | Linda Adams
2012 | Linda Adams
2013 | Linda Adams
2014 | Larry Adams
2015 | Larry Adams
2016 | Larry Adams
2017 | Bryan Phan
2018 | Bryan Phan
2019 | Bryan Phan
2020 | Bryan Phan/Canyon Chan
2021 | Canyon Chan
2022 | Canyon Chan
2023 | Canyon Chan/Alan Jung
2024 | Alan Jung
`),
  },
  {
    title: "Competition Director",
    members: parse(`
1960 | none
1961 | none
1962 | Bob Garretson
1963 | Bob Garretson
1964 | Bob Garretson
1965 | Bill Arnett
1966 | Dick Osgood
1967 | Jim Wellington
1968 | Gary Evans
1969 | Bob Sheldon
1970 | Bill Weitzel
1971 | Dick Osgood
1972 | Dick Spear
1973 | Steve Kirby
1974 | Dwight Mitchell
1975 | Dave Walden
1976 | Sharon Neidel
1977 | Ted Atlee
1978 | John Breedlove
1979 | Jerry Woods
1980 | Jerry Woods
1981 | Walt Maas
1982 | Watt Maas
1983 | Gary Fahl
1984 | Terry Zaccone
1985 | Darrell Terry
1986 | Eric Winston
1987 | Terry Sullivan
1988 | Jim Brooks
1989 | Stacy Lynd
1990 | Steve Conston
1991 | Steve Conston
1992 | Ken Mack
1993 | Kirk Doberenz
1994 | Kirk Doberenz
1995 | Curtis Robertson
1996 | Curtis Robertson
1997 | Kirk Doberenz
1998 | Kirk Doberenz
1999 | Bill Benz
2000 | Jeff Sykes
2001 | Bob Gardner
2002 | Bob Gardner
2003 | Dan Thompson
2004 | Dan Thompson
2005 | David Leong
2006 | David Leong
2007 | Neil Librock
2008 | Dan Thompson
2009 | Wayne Van Norsdall
2010 | Claude Leglise
2011 | Jeff Kost
2012 | Bill Benz
2013 | Carl Switzer
2014 | (position eliminated)
`),
  },
  {
    title: "Social Director",
    members: parse(`
1960 | none
1961 | D. Alcock
1962 | Karl Keller
1983 | Karl Keller
1964 | Karl Keller
1965 | George Neidel
1966 | Stu Grannis
1967 | Dwight Mitchell
1968 | Jack Tedford
1969 | Bob Wagner
1970 | Karl Keller
1971 | Bruce Anderson
1972 | Barbara Rose
1973 | John Clever
1974 | Jim Fleming
1975 | Tom Foster
1976 | Susie Atlee
1977 | Alan Brooking
1978 | Ted Atlee
1979 | Bob Sherman/Stephanie Home
1980 | Sharon Trethan
1981 | Dinah Patterson
1982 | Amy Schmidt
1983 | Valerie Blanchard
1984 | Valerie Blanchard
1985 | Paul Seidel
1986 | Karl Keller
1987 | Danielle Ringen
1988 | Danielle Ringen
1989 | Barbara Lateer
1990 | Jack Kuhn
1991 | Jack Kuhn
1992 | K. C. Sharp
1993 | Sharon Neidel
1994 | Jack Kuhn /Paul Seidel
1995 | Sharon Neidel
1996 | David Blanchard
1997 | Karen Neidel
1998 | Karen Neidel
1999 | Mary Beth Wilson
2000 | Mary Beth Wilson
2001 | Karen Neidel
2002 | Susan Kennedy
2003 | Howard Yao
2004 | Howard Yao/Paul Seidel-Smith
2005 | K.C. Sharp
2006 | K.C. Sharp
2007 | Mark Powell
2008 | Mark Powell
2009 | Mark Powell
2010 | Mark Powell
2011 | Kimberly Kinsel Tinawi
2012 | Joe Sweis
2013 | Michael Griffin
2014 | Michael Griffin
2015 | Michael Griffin
2016 | Bern Beecham
2017 | Bern Beecham
2018 | Bern Beecham
2019 | Serena Cheng
2020 | Serena Cheng
2021 | Kate Eframova
2022 | Kate Eframova
2023 | Kate Eframova
2024 | Kate Eframova
`),
  },
  {
    title: "Track Director",
    members: parse(`
2014 | Tim Smith
2015 | Tim Smith
2016 | Richard French
2017 | Richard French
2018 | Jim McClelland
2019 | Jim McClelland
2020 | Jim McClelland
2021 | Jim McClelland
2022 | Howard Yao
2023 | Howard Yao
2024 | Jim McClelland & Scott Kalkin
`),
  },
  {
    title: "Autocross Director",
    members: parse(`
2014 | Andrew Blyholder
2015 | Andrew Blyholder
2016 | Andrew Blyholder
2017 | Andrew Blyholder
2018 | Ed Hunter
2019 | Ed Hunter
2020 | Himanshu Patel
2021 | Himanshu Patel
2022 | Himanshu Patel
2023 | Himanshu Patel
2024 | Himanshu Patel
`),
  },
  {
    title: "Membership Director",
    members: parse(`
1960 | none
1961 | none
1962 | Larry Mowrey
1963 | Larry Mowrey
1964 | Dick Knight
1965 | Dick Knight
1966 | Don Lollich
1967 | Kirby Hollis
1968 | Barbara Rose
1969 | Dick Spear
1970 | Bruce Anderson
1971 | Marshall Peoples
1972 | Don Chang
1973 | Don Chang
1974 | Dick Wallace
1975 | Len Petersen
1976 | Linda Mitchell
1977 | Linda Mitchell
1978 | Alan Brooking
1979 | Sharon Neidel
1980 | David Blanchard
1981 | Mike Lommatzsch
1982 | Sharon Neidel
1983 | Joan Sanders
1984 | Charlie Arolla
1985 | Charlie Arolla
1986 | John Pichoto
1987 | Dick Petticrew
1988 | Chet Martin
1989 | Chet Martin
1990 | David Kimes
1991 | Bob Hummer
1992 | Bob Hummer
1993 | Lynn Chakel/David Kimes
1994 | Kerry Biddle
1995 | Dave McGuigan
1996 | Dave McGuigan
1997 | Louise Sousoures
1998 | Louise Sousoures
1999 | Ken Shahoian
2000 | Ken Shahoian
2001 | Cherie Kuhn
2002 | Cherie Kuhn
2003 | Chet Bottone
2004 | Chet Bottone & Louise Sousoures
2005 | Louise Sousoures
2006 | Louise Sousoures
2007 | Jeff Kost
2008 | Jeff Kost
2009 | Jeff Kost
2010 | Jeff Kost
2011 | Mike Sherman
2012 | Mike Sherman
2013 | Mike Sherman
2014 | Mike Sherman
2015 | Mike Sherman
2016 | Mike Sherman
2017 | Mike Sherman
2018 | Mike Sherman
2019 | Mike Sherman
2020 | Mike Sherman
2021 | Mike Sherman
2022 | Mike Sherman
2023 | Wen Shen
2024 | Wen Shen
`),
  },
  {
    title: "The Nugget Editor",
    members: parse(`
1960 | Burt Propp
1961 | Burt Propp
1962 | John Jensen
1963 | John Jensen
1964 | John Jensen
1965 | Ellen Knjght & Ann Keller
1966 | Nancy Knight
1967 | Nancy Knight
1968 | Nancy Knight
1969 | Barbara Jones
1970 | Ann Keller
1971 | Charmayne Salter
1972 | Charmayne Salter
1973 | Ray & Ann Hunt
1974 | Nancy McCarthy
1975 | Sonia Blow
1976 | Al Berens
1977 | Tom & Linda Foster
1978 | Tom & Linda Foster
1979 | Jeff Lateer
1980 | Jeff Lateer
1981 | Jeff Lateer
1982 | Mercy Lain
1983 | Amy Schmidt
1984 | Amy Schmidt
1985 | Janet Buck
1986 | Llew Kinst
1987 | Al Berens
1988 | Al Berens
1989 | Al Berens
1990 | Julie Stiller
1991 | Thompson Smith
1992 | Chet Martin
1993 | Chet Martin
1994 | Chet Martin
1995 | Chet Martin
1996 | Richard Gray
1997 | Richard Gray
1998 | Dave Dunwoodie
1999 | Dave Dunwoodie
2000 | Clinton Wong/Howard Yao
2001 | Howard Yao
2002 | Howard Yao/Jim Bauman & Tom Pickett
2003 | Jim Bauman & Tom Pickett
2004 | Jim Bauman & Tom Pickett
2005 | John Celona
2006 | John Celona
2007 | John Celona
2008 | John Celona
2009 | John Celona
2010 | John Celona
2011 | John Celona
2012 | John Celona
2013 | John Celona
2014 | John Celona
2015 | John Celona
2016 | John Celona
2017 | John Celona
2018 | John Celona
2019 | John Celona
2020 | John Celona
2021 | Aleksey Kadukin
2022 | Aleksey Kadukin
2023 | Jim Tierney
2024 | Jim Tierney
`),
  },
  {
    title: "Webmaster",
    members: parse(`
1996 | Greg Braun
1997 | Greg Braun
1998 | Greg Braun
1999 | Lenn Ott/Greg Braun
2000 | Greg Braun
2001 | Greg Braun/Susan Angebranndt
2002 | Susan Angebranndt
2003 | Susan Angebranndt
2004 | Susan Angebranndt
2005 | Susan Angebranndt & Tchie Tao
2006 | Susan Angebranndt
2007 | Susan Angebranndt
2008 | Paul Larson
2009 | Paul Larson
2010 | Andrew Forrest
2011 | Andrew Forrest
2012 | Andrew Forrest
2013 | Andrew Forrest
2014 | (vacant)
2015 | Thorben Primke
2016 | Thorben Primke
2017 | Brad Kellett
2018 | Marianne Merritt
2019 | Marianne Merritt
2020 | Christina Hamilton
2021 | Christina Hamilton
2022 | Christina Hamilton
2023 | Christina Hamilton
2024 | Christina Hamilton & Alex Wu
`),
  },
];
