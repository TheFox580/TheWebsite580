<script lang="ts">
    import { CalendarClock, CalendarX2, CalendarCheck2 } from "@o7/icon/lucide";
    import { getMonthNumber } from "$lib/functions/utils/dateStuff";
    import { dev } from "$app/env"

    const now = new Date()

    if (dev) now.setFullYear(2027);

    const days = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"]

    const streams = [
      {month: "January", days: [
        {number: 1, vod: "", streamed: false},
        {number: 2, vod: "", streamed: false},
        {number: 3, vod: "", streamed: false},
        {number: 4, vod: "", streamed: false},
        {number: 5, vod: "", streamed: false},
        {number: 6, vod: "", streamed: false},
        {number: 7, vod: "", streamed: false},
        {number: 8, vod: "", streamed: false},
        {number: 9, vod: "", streamed: false},
        {number: 10, vod: "", streamed: false},
        {number: 11, vod: "", streamed: false},
        {number: 12, vod: "", streamed: false},
        {number: 13, vod: "", streamed: false},
        {number: 14, vod: "", streamed: false},
        {number: 15, vod: "", streamed: false},
        {number: 16, vod: "", streamed: false},
        {number: 17, vod: "", streamed: false},
        {number: 18, vod: "", streamed: false},
        {number: 19, vod: "", streamed: false},
        {number: 20, vod: "", streamed: false},
        {number: 21, vod: "", streamed: false},
        {number: 22, vod: "", streamed: false},
        {number: 23, vod: "", streamed: false},
        {number: 24, vod: "", streamed: false},
        {number: 25, vod: "", streamed: false},
        {number: 26, vod: "", streamed: false},
        {number: 27, vod: "", streamed: false},
        {number: 28, vod: "", streamed: false},
        {number: 29, vod: "", streamed: false},
        {number: 30, vod: "", streamed: false},
        {number: 31, vod: "", streamed: false},
      ], offset: 4},
      {month: "February", days: [
        {number: 1, vod: "", streamed: false},
        {number: 2, vod: "", streamed: false},
        {number: 3, vod: "", streamed: false},
        {number: 4, vod: "", streamed: false},
        {number: 5, vod: "", streamed: false},
        {number: 6, vod: "", streamed: false},
        {number: 7, vod: "", streamed: false},
        {number: 8, vod: "", streamed: false},
        {number: 9, vod: "", streamed: false},
        {number: 10, vod: "", streamed: false},
        {number: 11, vod: "", streamed: false},
        {number: 12, vod: "", streamed: false},
        {number: 13, vod: "", streamed: false},
        {number: 14, vod: "", streamed: false},
        {number: 15, vod: "", streamed: false},
        {number: 16, vod: "", streamed: false},
        {number: 17, vod: "", streamed: false},
        {number: 18, vod: "", streamed: false},
        {number: 19, vod: "", streamed: false},
        {number: 20, vod: "", streamed: false},
        {number: 21, vod: "", streamed: false},
        {number: 22, vod: "", streamed: false},
        {number: 23, vod: "", streamed: false},
        {number: 24, vod: "", streamed: false},
        {number: 25, vod: "", streamed: false},
        {number: 26, vod: "", streamed: false},
        {number: 27, vod: "", streamed: false},
        {number: 28, vod: "", streamed: false},
      ], offset: 0},
      {month: "March", days: [
        {number: 1, vod: "", streamed: false},
        {number: 2, vod: "", streamed: false},
        {number: 3, vod: "", streamed: false},
        {number: 4, vod: "", streamed: false},
        {number: 5, vod: "", streamed: false},
        {number: 6, vod: "", streamed: false},
        {number: 7, vod: "", streamed: false},
        {number: 8, vod: "", streamed: false},
        {number: 9, vod: "", streamed: false},
        {number: 10, vod: "", streamed: false},
        {number: 11, vod: "", streamed: false},
        {number: 12, vod: "", streamed: false},
        {number: 13, vod: "", streamed: false},
        {number: 14, vod: "", streamed: false},
        {number: 15, vod: "", streamed: false},
        {number: 16, vod: "", streamed: false},
        {number: 17, vod: "", streamed: false},
        {number: 18, vod: "", streamed: false},
        {number: 19, vod: "", streamed: false},
        {number: 20, vod: "", streamed: false},
        {number: 21, vod: "", streamed: false},
        {number: 22, vod: "", streamed: false},
        {number: 23, vod: "", streamed: false},
        {number: 24, vod: "", streamed: false},
        {number: 25, vod: "", streamed: false},
        {number: 26, vod: "", streamed: false},
        {number: 27, vod: "", streamed: false},
        {number: 28, vod: "", streamed: false},
        {number: 29, vod: "", streamed: false},
        {number: 30, vod: "", streamed: false},
        {number: 31, vod: "", streamed: false},
      ], offset: 0},
      {month: "April", days: [
        {number: 1, vod: "", streamed: false},
        {number: 2, vod: "", streamed: false},
        {number: 3, vod: "", streamed: false},
        {number: 4, vod: "", streamed: false},
        {number: 5, vod: "", streamed: false},
        {number: 6, vod: "", streamed: false},
        {number: 7, vod: "", streamed: false},
        {number: 8, vod: "", streamed: false},
        {number: 9, vod: "", streamed: false},
        {number: 10, vod: "", streamed: false},
        {number: 11, vod: "", streamed: false},
        {number: 12, vod: "", streamed: false},
        {number: 13, vod: "", streamed: false},
        {number: 14, vod: "", streamed: false},
        {number: 15, vod: "", streamed: false},
        {number: 16, vod: "", streamed: false},
        {number: 17, vod: "", streamed: false},
        {number: 18, vod: "", streamed: false},
        {number: 19, vod: "", streamed: false},
        {number: 20, vod: "", streamed: false},
        {number: 21, vod: "", streamed: false},
        {number: 22, vod: "", streamed: false},
        {number: 23, vod: "", streamed: false},
        {number: 24, vod: "", streamed: false},
        {number: 25, vod: "", streamed: false},
        {number: 26, vod: "", streamed: false},
        {number: 27, vod: "", streamed: false},
        {number: 28, vod: "", streamed: false},
        {number: 29, vod: "", streamed: false},
        {number: 30, vod: "", streamed: false},
      ], offset: 3},
      {month: "May", days: [
        {number: 1, vod: "", streamed: false},
        {number: 2, vod: "", streamed: false},
        {number: 3, vod: "", streamed: false},
        {number: 4, vod: "", streamed: false},
        {number: 5, vod: "", streamed: false},
        {number: 6, vod: "", streamed: false},
        {number: 7, vod: "", streamed: false},
        {number: 8, vod: "", streamed: false},
        {number: 9, vod: "", streamed: false},
        {number: 10, vod: "", streamed: false},
        {number: 11, vod: "", streamed: false},
        {number: 12, vod: "", streamed: false},
        {number: 13, vod: "", streamed: false},
        {number: 14, vod: "", streamed: false},
        {number: 15, vod: "", streamed: false},
        {number: 16, vod: "", streamed: false},
        {number: 17, vod: "", streamed: false},
        {number: 18, vod: "", streamed: false},
        {number: 19, vod: "", streamed: false},
        {number: 20, vod: "", streamed: false},
        {number: 21, vod: "", streamed: false},
        {number: 22, vod: "", streamed: false},
        {number: 23, vod: "", streamed: false},
        {number: 24, vod: "", streamed: false},
        {number: 25, vod: "", streamed: false},
        {number: 26, vod: "", streamed: false},
        {number: 27, vod: "", streamed: false},
        {number: 28, vod: "", streamed: false},
        {number: 29, vod: "", streamed: false},
        {number: 30, vod: "", streamed: false},
        {number: 31, vod: "", streamed: false},
      ], offset: 5},
      {month: "June", days: [
        {number: 1, vod: "", streamed: false},
        {number: 2, vod: "", streamed: false},
        {number: 3, vod: "", streamed: false},
        {number: 4, vod: "", streamed: false},
        {number: 5, vod: "", streamed: false},
        {number: 6, vod: "", streamed: false},
        {number: 7, vod: "", streamed: false},
        {number: 8, vod: "", streamed: false},
        {number: 9, vod: "", streamed: false},
        {number: 10, vod: "", streamed: false},
        {number: 11, vod: "", streamed: false},
        {number: 12, vod: "", streamed: false},
        {number: 13, vod: "", streamed: false},
        {number: 14, vod: "", streamed: false},
        {number: 15, vod: "", streamed: false},
        {number: 16, vod: "", streamed: false},
        {number: 17, vod: "", streamed: false},
        {number: 18, vod: "", streamed: false},
        {number: 19, vod: "", streamed: false},
        {number: 20, vod: "", streamed: false},
        {number: 21, vod: "", streamed: false},
        {number: 22, vod: "", streamed: false},
        {number: 23, vod: "", streamed: false},
        {number: 24, vod: "", streamed: false},
        {number: 25, vod: "", streamed: false},
        {number: 26, vod: "", streamed: false},
        {number: 27, vod: "", streamed: false},
        {number: 28, vod: "", streamed: false},
        {number: 29, vod: "", streamed: false},
        {number: 30, vod: "", streamed: false},
      ], offset: 1},
      {month: "July", days: [
        {number: 1, vod: "", streamed: false},
        {number: 2, vod: "", streamed: false},
        {number: 3, vod: "", streamed: false},
        {number: 4, vod: "", streamed: false},
        {number: 5, vod: "", streamed: false},
        {number: 6, vod: "", streamed: false},
        {number: 7, vod: "", streamed: false},
        {number: 8, vod: "", streamed: false},
        {number: 9, vod: "", streamed: false},
        {number: 10, vod: "", streamed: false},
        {number: 11, vod: "", streamed: false},
        {number: 12, vod: "", streamed: false},
        {number: 13, vod: "", streamed: false},
        {number: 14, vod: "", streamed: false},
        {number: 15, vod: "", streamed: false},
        {number: 16, vod: "", streamed: false},
        {number: 17, vod: "", streamed: false},
        {number: 18, vod: "", streamed: false},
        {number: 19, vod: "", streamed: false},
        {number: 20, vod: "", streamed: false},
        {number: 21, vod: "", streamed: false},
        {number: 22, vod: "", streamed: false},
        {number: 23, vod: "", streamed: false},
        {number: 24, vod: "", streamed: false},
        {number: 25, vod: "", streamed: false},
        {number: 26, vod: "", streamed: false},
        {number: 27, vod: "", streamed: false},
        {number: 28, vod: "", streamed: false},
        {number: 29, vod: "", streamed: false},
        {number: 30, vod: "", streamed: false},
        {number: 31, vod: "", streamed: false},
      ], offset: 3},
      {month: "August", days: [
        {number: 1, vod: "", streamed: false},
        {number: 2, vod: "", streamed: false},
        {number: 3, vod: "", streamed: false},
        {number: 4, vod: "", streamed: false},
        {number: 5, vod: "", streamed: false},
        {number: 6, vod: "", streamed: false},
        {number: 7, vod: "", streamed: false},
        {number: 8, vod: "", streamed: false},
        {number: 9, vod: "", streamed: false},
        {number: 10, vod: "", streamed: false},
        {number: 11, vod: "", streamed: false},
        {number: 12, vod: "", streamed: false},
        {number: 13, vod: "", streamed: false},
        {number: 14, vod: "", streamed: false},
        {number: 15, vod: "", streamed: false},
        {number: 16, vod: "", streamed: false},
        {number: 17, vod: "", streamed: false},
        {number: 18, vod: "", streamed: false},
        {number: 19, vod: "", streamed: false},
        {number: 20, vod: "", streamed: false},
        {number: 21, vod: "", streamed: false},
        {number: 22, vod: "", streamed: false},
        {number: 23, vod: "", streamed: false},
        {number: 24, vod: "", streamed: false},
        {number: 25, vod: "", streamed: false},
        {number: 26, vod: "", streamed: false},
        {number: 27, vod: "", streamed: false},
        {number: 28, vod: "", streamed: false},
        {number: 29, vod: "", streamed: false},
        {number: 30, vod: "", streamed: false},
        {number: 31, vod: "", streamed: false},
      ], offset: 6},
      {month: "September", days: [
        {number: 1, vod: "", streamed: false},
        {number: 2, vod: "", streamed: false},
        {number: 3, vod: "", streamed: false},
        {number: 4, vod: "", streamed: false},
        {number: 5, vod: "", streamed: false},
        {number: 6, vod: "", streamed: false},
        {number: 7, vod: "", streamed: false},
        {number: 8, vod: "", streamed: false},
        {number: 9, vod: "", streamed: false},
        {number: 10, vod: "", streamed: false},
        {number: 11, vod: "", streamed: false},
        {number: 12, vod: "", streamed: false},
        {number: 13, vod: "", streamed: false},
        {number: 14, vod: "", streamed: false},
        {number: 15, vod: "", streamed: false},
        {number: 16, vod: "", streamed: false},
        {number: 17, vod: "", streamed: false},
        {number: 18, vod: "", streamed: false},
        {number: 19, vod: "", streamed: false},
        {number: 20, vod: "", streamed: false},
        {number: 21, vod: "", streamed: false},
        {number: 22, vod: "", streamed: false},
        {number: 23, vod: "", streamed: false},
        {number: 24, vod: "", streamed: false},
        {number: 25, vod: "", streamed: false},
        {number: 26, vod: "", streamed: false},
        {number: 27, vod: "", streamed: false},
        {number: 28, vod: "", streamed: false},
        {number: 29, vod: "", streamed: false},
        {number: 30, vod: "", streamed: false},
      ], offset: 2},
      {month: "October", days: [
        {number: 1, vod: "", streamed: false},
        {number: 2, vod: "", streamed: false},
        {number: 3, vod: "", streamed: false},
        {number: 4, vod: "", streamed: false},
        {number: 5, vod: "", streamed: false},
        {number: 6, vod: "", streamed: false},
        {number: 7, vod: "", streamed: false},
        {number: 8, vod: "", streamed: false},
        {number: 9, vod: "", streamed: false},
        {number: 10, vod: "", streamed: false},
        {number: 11, vod: "", streamed: false},
        {number: 12, vod: "", streamed: false},
        {number: 13, vod: "", streamed: false},
        {number: 14, vod: "", streamed: false},
        {number: 15, vod: "", streamed: false},
        {number: 16, vod: "", streamed: false},
        {number: 17, vod: "", streamed: false},
        {number: 18, vod: "", streamed: false},
        {number: 19, vod: "", streamed: false},
        {number: 20, vod: "", streamed: false},
        {number: 21, vod: "", streamed: false},
        {number: 22, vod: "", streamed: false},
        {number: 23, vod: "", streamed: false},
        {number: 24, vod: "", streamed: false},
        {number: 25, vod: "", streamed: false},
        {number: 26, vod: "", streamed: false},
        {number: 27, vod: "", streamed: false},
        {number: 28, vod: "", streamed: false},
        {number: 29, vod: "", streamed: false},
        {number: 30, vod: "", streamed: false},
        {number: 31, vod: "", streamed: false},
      ], offset: 4},
      {month: "November", days: [
        {number: 1, vod: "", streamed: false},
        {number: 2, vod: "", streamed: false},
        {number: 3, vod: "", streamed: false},
        {number: 4, vod: "", streamed: false},
        {number: 5, vod: "", streamed: false},
        {number: 6, vod: "", streamed: false},
        {number: 7, vod: "", streamed: false},
        {number: 8, vod: "", streamed: false},
        {number: 9, vod: "", streamed: false},
        {number: 10, vod: "", streamed: false},
        {number: 11, vod: "", streamed: false},
        {number: 12, vod: "", streamed: false},
        {number: 13, vod: "", streamed: false},
        {number: 14, vod: "", streamed: false},
        {number: 15, vod: "", streamed: false},
        {number: 16, vod: "", streamed: false},
        {number: 17, vod: "", streamed: false},
        {number: 18, vod: "", streamed: false},
        {number: 19, vod: "", streamed: false},
        {number: 20, vod: "", streamed: false},
        {number: 21, vod: "", streamed: false},
        {number: 22, vod: "", streamed: false},
        {number: 23, vod: "", streamed: false},
        {number: 24, vod: "", streamed: false},
        {number: 25, vod: "", streamed: false},
        {number: 26, vod: "", streamed: false},
        {number: 27, vod: "", streamed: false},
        {number: 28, vod: "", streamed: false},
        {number: 29, vod: "", streamed: false},
        {number: 30, vod: "", streamed: false},
      ], offset: 0},
      {month: "December", days: [
        {number: 1, vod: "", streamed: false},
        {number: 2, vod: "", streamed: false},
        {number: 3, vod: "", streamed: false},
        {number: 4, vod: "", streamed: false},
        {number: 5, vod: "", streamed: false},
        {number: 6, vod: "", streamed: false},
        {number: 7, vod: "", streamed: false},
        {number: 8, vod: "", streamed: false},
        {number: 9, vod: "", streamed: false},
        {number: 10, vod: "", streamed: false},
        {number: 11, vod: "", streamed: false},
        {number: 12, vod: "", streamed: false},
        {number: 13, vod: "", streamed: false},
        {number: 14, vod: "", streamed: false},
        {number: 15, vod: "", streamed: false},
        {number: 16, vod: "", streamed: false},
        {number: 17, vod: "", streamed: false},
        {number: 18, vod: "", streamed: false},
        {number: 19, vod: "", streamed: false},
        {number: 20, vod: "", streamed: false},
        {number: 21, vod: "", streamed: false},
        {number: 22, vod: "", streamed: false},
        {number: 23, vod: "", streamed: false},
        {number: 24, vod: "", streamed: false},
        {number: 25, vod: "", streamed: false},
        {number: 26, vod: "", streamed: false},
        {number: 27, vod: "", streamed: false},
        {number: 28, vod: "", streamed: false},
        {number: 29, vod: "", streamed: false},
        {number: 30, vod: "", streamed: false},
        {number: 31, vod: "", streamed: false},
      ], offset: 2},
    ];

    function hasStreamed(month: string, day: number): boolean{
      const stream_month = streams[getMonthNumber(month)];
      return stream_month.days[day-1].streamed;
    }

    function totalDaysSince0(): number{
      if (now.getFullYear() < 2027) return 0;
      let days = 0;
      for (const month of streams){
        if (getMonthNumber(month.month) < now.getMonth()) days += month.days.length;
        else if (getMonthNumber(month.month) === now.getMonth()) {
          for (const day of month.days){
            if (day.number < now.getDate()) days++;
          }
        }
      }

      return days
    }

    function totalDaysStreamed(): number{
      let daysStreamed = 0;
      for (const month of streams){
        for (const day of month.days){
          if (day.streamed) daysStreamed++;
        }
      }

      return daysStreamed
    }
</script>

<svelte:head>
    <link rel="stylesheet" href="/styles/default.css" />
    <title>2027 Streams</title>
</svelte:head>

<div class="w-screen h-full flex flex-col items-center">
    <div class="my-5 text-center">
        <h1 class="my-1 text-6xl">2027 Streams</h1>
        <h2 class="my-1 text-4xl">{totalDaysStreamed()}/{totalDaysSince0()} streams done</h2>
    </div>

    <div class="my-10"></div> <!-- Blank between stuff -->

    <div class="flex flex-row flex-wrap justify-center">

        {#if now.getFullYear() < 2027}
            {#each streams as months}

                    <div class="flex flex-col items-center m-5">
                        <h2 class="text-4xl">{months.month}</h2>
                        <div class="grid grid-cols-7 my-2 justify-evenly text-center">
                            {#each days as day, index}
                                {#if index < 5}
                                    <h3 class="text-2xl m-1 text-mocha-text">
                                        {day}
                                    </h3>
                                {:else}
                                    <h3 class="text-2xl m-1 text-mocha-red">
                                        {day}
                                    </h3>
                                {/if}
                            {/each}
                        </div>

                        <div class="grid grid-cols-7 my-2 justify-evenly">
                            {#each {length: months.offset}, _}
                                <div class="my-1 mx-2.5 text-mocha-bg">
                                    <CalendarClock/>
                                </div>
                            {/each}

                            {#each months.days as day}
                                <div class="my-1 mx-2.5 text-mocha-orange" title="Waiting for the {months.month} {day.number} stream">
                                    <a href="/schedule" class="cursor-pointer">
                                        <CalendarClock/>
                                    </a>
                                </div>
                            {/each}

                        </div>
                    </div>

            {/each}
        {:else}
          {#each streams as months}
                  <div class="flex flex-col items-center m-5">
                      <h2 class="text-4xl">{months.month}</h2>
                      <div class="grid grid-cols-7 my-2 justify-evenly text-center">
                          {#each days as day, index}
                              {#if index < 5}
                                  <h3 class="text-2xl m-1 text-mocha-text">
                                      {day}
                                  </h3>
                              {:else}
                                  <h3 class="text-2xl m-1 text-mocha-red">
                                      {day}
                                  </h3>
                              {/if}
                          {/each}
                      </div>

                      <div class="grid grid-cols-7 my-2 justify-evenly">
                          {#each {length: months.offset}, _}
                              <div class="my-1 mx-2.5 text-mocha-bg">
                                  <CalendarClock/>
                              </div>
                          {/each}

                          {#each months.days as day}
                              {#if now.getMonth() >= getMonthNumber(months.month)}
                                  {#if now.getMonth() === getMonthNumber(months.month)}
                                      {#if now.getDate() > day.number}
                                          {#if hasStreamed(months.month, day.number)}
                                          <div class="my-1 mx-2.5 text-mocha-green" title="Streamed on {months.month} {day.number} ({day.vod ? "VOD available" : "VOD not available yet"})">
                                                  {#if day.vod != ""}
                                                      <a href="{day.vod}" target="_blank" class="cursor-pointer">
                                                          <CalendarCheck2/>
                                                      </a>
                                                  {:else}
                                                      <CalendarCheck2/>
                                                  {/if}
                                              </div>
                                          {:else}
                                              <div class="my-1 mx-2.5 text-mocha-red" title="Didn't stream on {months.month} {day.number}">
                                                  <CalendarX2/>
                                              </div>
                                          {/if}
                                      {:else}
                                          <div class="my-1 mx-2.5 text-mocha-orange" title="Waiting for the {months.month} {day.number} stream">
                                              <CalendarClock/>
                                          </div>
                                      {/if}
                                  {:else}
                                    {#if hasStreamed(months.month, day.number)}
                                        <div class="my-1 mx-2.5 text-mocha-green" title="Streamed on {months.month} {day.number} ({day.vod ? "VOD available" : "VOD not available yet"})">
                                            {#if day.vod != ""}
                                                <a href="{day.vod}" target="_blank" class="cursor-pointer">
                                                    <CalendarCheck2/>
                                                </a>
                                            {:else}
                                                <CalendarCheck2/>
                                            {/if}
                                        </div>
                                    {:else}
                                        <div class="my-1 mx-2.5 text-mocha-red" title="Didn't stream on {months.month} {day.number}">
                                            <CalendarX2/>
                                        </div>
                                    {/if}
                                  {/if}
                              {:else}
                                  <div class="my-1 mx-2.5 text-mocha-orange" title="Waiting for the {months.month} {day.number} stream">
                                      <CalendarClock/>
                                  </div>
                              {/if}
                          {/each}

                      </div>
                  </div>

          {/each}
        {/if}
    </div>
</div>
