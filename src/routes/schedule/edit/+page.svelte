<script lang="ts">
    import type { Stream } from "$lib/interfaces/schedule/Schedule";
    import type { PageData } from "./$types";
    import { SignOut } from "@auth/sveltekit/components";
    import { getMonth } from "$lib/functions/utils/dateStuff";
    import { z } from "$lib/functions/utils/numberFormatting";
    import { dev } from "$app/environment";
    import { Radio, RadioOff, Calendar, ArrowUp10 } from "@o7/icon/lucide";
    import { updated } from "$app/state";

    const { data } = $props<{
        data: PageData;
    }>();

    const current_timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

    const old_streams: Stream[] = $state(data.old_streams);
    const current_streams: Stream[] = $state(data.current_streams);
    const next_streams: Stream[] = $state(data.next_streams);

    let menu: string = $state("scheduled");
    let message_added: string = $state("");
    let message_edited: string = $state("");

    let edit: Stream | undefined = $state(undefined);

    const backend_url = dev ? "http://localhost:8787" : "https://backend.thefox580.me";

    function formatDate(date: string): string{
      const now: Date = new Date();
      return date + ":00.000" + (-now.getTimezoneOffset() / 60 < 0
          ? ""
          : "+" + z(-now.getTimezoneOffset() / 60) + ":" + z(Math.abs(now.getTimezoneOffset()) % 60));
    }

    function sortStreams(){
      old_streams.sort((a, b) => {
        return (a.time < b.time ? -1 : (b.time < a.time ? 1 : (a.estimated_length < b.estimated_length ? -1 : (b.estimated_length < a.estimated_length ? 1 : 0))))
      })
      current_streams.sort((a, b) => {
        return (a.time < b.time ? -1 : (b.time < a.time ? 1 : (a.estimated_length < b.estimated_length ? -1 : (b.estimated_length < a.estimated_length ? 1 : 0))))
      })
      next_streams.sort((a, b) => {
        return (a.time < b.time ? -1 : (b.time < a.time ? 1 : (a.estimated_length < b.estimated_length ? -1 : (b.estimated_length < a.estimated_length ? 1 : 0))))
      })
    }

    sortStreams();

    function update_edit(){

      const edit_stream_box = (<HTMLSelectElement>document.getElementById("edit_stream"));

      const found = next_streams.find((stream) => stream.id === edit_stream_box.options[edit_stream_box.selectedIndex].id); //This should always work?

      if (!found) return

      force_update_edit(found);
    }

    function force_update_edit(stream: Stream){

      edit = stream;

      const edit_stream_box = (<HTMLSelectElement>document.getElementById("edit_stream"));

      for (const optionIndex in edit_stream_box.options){
        const option = edit_stream_box.options[optionIndex];
        if (option.text === `${stream.channel} | ${stream.category} - ${stream.title}`){
          edit_stream_box.selectedIndex = parseInt(optionIndex);
          break;
        }
      }

      (<HTMLInputElement>document.getElementById("edit_title")).value = edit.title;
      (<HTMLInputElement>document.getElementById("edit_category")).value = edit.category;

      const start_time = new Date(edit.time*1000);

      (<HTMLInputElement>document.getElementById("edit_stream-time")).value = `${start_time.getFullYear()}-${z(start_time.getMonth()+1)}-${z(start_time.getDate())}T${z(start_time.getHours())}:${z(start_time.getMinutes())}`; //"year-month-dayThour:minute" LOCAL TIME

      (<HTMLInputElement>document.getElementById("edit_duration")).value = edit.estimated_length.toString();
      (<HTMLInputElement>document.getElementById("edit_image")).value = edit.image_name;
      (<HTMLInputElement>document.getElementById("edit_channel")).value = edit.channel;
    }

    async function addStream(){

      const title = (<HTMLInputElement>document.getElementById("title")).value
      const category = (<HTMLInputElement>document.getElementById("category")).value;

      const stream_date = <HTMLInputElement>document.getElementById("stream-time");
      const time = new Date(formatDate(stream_date.value)).getTime()/1000;

      const estimated_length = parseInt((<HTMLInputElement>document.getElementById("duration")).value)
      const image_name = (<HTMLInputElement>document.getElementById("image")).value;
      const channel = (<HTMLInputElement>document.getElementById("channel")).value;

      if (title && category && time && estimated_length && image_name){
        let stream: Stream = {
          category,
          channel,
          estimated_length,
          image_name,
          time,
          title,
          current_timezone
        }

        const res = await fetch(backend_url + "/api/schedule", {
          method: "POST",
          headers: {
            "x-twitch-id": data.session.providerAccountId,
            "x-twitch-access-token": data.session.access_token,
            "content-type": "application/json",
          },
          body: JSON.stringify(stream)
          });

        if (res.ok){
          if (res.status === 200){
            const stream_id = (await res.json()).id;
            stream.id = stream_id;
          }

          next_streams.push(stream);
          sortStreams();

          message_added = `"${stream.title}" has been added. Check "Stream Schedule" to see it.`
        } else {
          console.log(res.status);
          console.log(res.statusText);
          console.log(await res.json());
        }
      }
    }

    async function editStream(){

      if (!edit) return;

      const title = (<HTMLInputElement>document.getElementById("edit_title")).value;
      const category = (<HTMLInputElement>document.getElementById("edit_category")).value;

      const stream_date = <HTMLInputElement>document.getElementById("edit_stream-time");
      const time = new Date(formatDate(stream_date.value)).getTime()/1000;

      const estimated_length = parseInt((<HTMLInputElement>document.getElementById("edit_duration")).value)
      const image_name = (<HTMLInputElement>document.getElementById("edit_image")).value;
      const channel = (<HTMLInputElement>document.getElementById("edit_channel")).value;

      if (title && category && time && estimated_length && image_name){
        edit = {
          category,
          channel,
          estimated_length,
          id: edit.id,
          image_name,
          time,
          title,
          current_timezone
        }

        const res = await fetch(backend_url + "/api/schedule", {
          method: "PATCH",
          headers: {
            "x-twitch-id": data.session.providerAccountId,
            "x-twitch-access-token": data.session.access_token,
            "content-type": "application/json",
          },
          body: JSON.stringify(edit)
          });

        if (res.ok){
          const found = next_streams.findIndex((stream) => stream.id === edit?.id);

          next_streams[found] = edit

          sortStreams();

          message_edited = `"${edit.title}" has been edited. Check "Stream Schedule" to see it.`
        } else {
          console.log(res.status);
          console.log(res.statusText);
          console.log(await res.json());
        }
      }
    }

    async function removeStream(stream: Stream){
      await fetch(backend_url + "/api/schedule", {
        method: "DELETE",
        headers: {
          "x-twitch-id": data.session.providerAccountId,
          "x-twitch-access-token": data.session.access_token,
          "content-type": "application/json",
        },
        body: JSON.stringify(stream)
      });
      sortStreams();
    }

    function isEmptyOrSpaces(str:string): boolean{
        return str === null || str.match(/^ *$/) !== null;
    }
</script>

<svelte:head>
    <link rel="stylesheet" href="/styles/schedule/schedule.css" />
    <title>Editing Stream Schedule</title>
</svelte:head>

<div class="w-full h-screen flex flex-col">
    <div class="w-full h-6 flex justify-center items-center my-5">
        <span class="mr-5 text-center text-mocha-text"
            >Signed in as {data.session.user.name}</span
        >
        <SignOut
            signOutPage="api/twitch/signout"
            options={{ redirectTo: "/schedule" }}
        >
            <span
                slot="submitButton"
                class="p-2.5 border-4 border-purple-800 rounded-xl bg-purple-500 text-center text-white cursor-pointer"
                >Sign Out</span
            >
        </SignOut>
    </div>
    <div class="w-full h-6 flex justify-center items-center my-5">
        <button
            class="rounded-xl mx-3 py-2 px-1 bg-blue-600 cursor-pointer text-white"
            style="filter: grayscale({menu === "scheduled" ? "0" : "1"});"
            onclick={() => {
              menu = "scheduled";
              message_added = "";
            }}
        >Scheduled Streams</button>
        <button
            class="rounded-xl mx-3 py-2 px-1 bg-blue-600 cursor-pointer text-white"
            style="filter: grayscale({menu === "editing" ? "0" : "1"});"
            onclick={() => {
              menu = "editing";
              message_added = "";
            }}
        >Add/Edit Streams</button>
    </div>
    <div class="w-auto h-auto">
        {#if menu === "scheduled"}
        <div class="w-full flex flex-col items-center justify-center px-2 py-5 my-5">
                <div class="flex flex-row items-center text-mocha-red">
                    <Radio/>
                    <p class="ml-3 text-2xl">Live</p>
                </div>
                <div class="w-9/10">
                    {#if current_streams.length <=0}
                        <div class="flex flex-row items-center w-full h-auto">
                            <div class="live w-full flex flex-row items-center justify-center px-2 py-5 my-5 rounded-2xl border-4">
                                <div class="w-full h-auto text-mocha-red flex flex-col items-center justify-center mx-5 text-center">
                                    <p class="text-4xl font-bold underline">No Ongoing Streams</p>
                                </div>
                            </div>
                        </div>
                    {/if}
                    {#each current_streams as stream, index}
                        <div class="flex flex-row items-center w-full h-auto">
                          <a href="https://www.twitch.tv/{stream.channel}" target="_blank" class="w-full mx-2">
                              <div class="live w-full flex flex-row items-center justify-center px-2 py-5 my-5 rounded-2xl border-4">
                                  <div class="w-{!isEmptyOrSpaces(stream.image_name) ? "8/10" : "full"} h-auto text-red-600 flex flex-col items-center justify-center mx-5 text-center">
                                      <p class="text-4xl">{stream.title}</p>
                                      <p class="text-3xl">{stream.category}</p>
                                      <p class="text-2xl">{getMonth(new Date(stream.time*1000).getMonth())} {new Date(stream.time*1000).getDate()} from {z(new Date(stream.time*1000).getHours())}:{z(new Date(stream.time*1000).getMinutes())} to {z(new Date((stream.time+stream.estimated_length*60)*1000).getHours())}:{z(new Date((stream.time+stream.estimated_length*60)*1000).getMinutes())}</p>
                                  </div>
                                  {#if !isEmptyOrSpaces(stream.image_name)}
                                    <img src="/img/schedule/{stream.image_name}" alt={stream.image_name} class="w-60 rounded-xl h-36"/>
                                  {/if}
                              </div>
                          </a>
                          <div class="flex flex-col">
                              <button class="bg-red-600 py-1 px-2 mx-2 rounded-xl cursor-pointer h-full text-white" onclick={() => {
                                  removeStream(stream);
                                  current_streams.splice(index, 1);
                                  sortStreams();
                              }}>Delete Stream</button>
                          </div>
                        </div>
                    {/each}
                </div>
        </div>
          <div class="w-full flex flex-col items-center justify-center px-2 py-5 my-5">
                  <div class="flex flex-row items-center text-mocha-green">
                      <Calendar/>
                      <p class="ml-3 text-2xl">Upcoming</p>
                  </div>
                  <div class="w-9/10">
                      {#each next_streams as stream, index}
                          <div class="flex flex-row items-center w-full h-auto">
                            <a href="https://www.twitch.tv/{stream.channel}" target="_blank" class="w-full mx-2">
                                <div class="future w-full flex flex-row items-center justify-center px-2 py-5 my-5 rounded-2xl border-4"
                                    >
                                    <div class="w-{!isEmptyOrSpaces(stream.image_name) ? "8/10" : "full"} h-auto text-mocha-text flex flex-col items-center justify-center mx-5 text-center">
                                        <p class="text-4xl">{stream.title}</p>
                                        <p class="text-3xl">{stream.category}</p>
                                        <p class="text-2xl">{getMonth(new Date(stream.time*1000).getMonth())} {new Date(stream.time*1000).getDate()} from {z(new Date(stream.time*1000).getHours())}:{z(new Date(stream.time*1000).getMinutes())} to {z(new Date((stream.time+stream.estimated_length*60)*1000).getHours())}:{z(new Date((stream.time+stream.estimated_length*60)*1000).getMinutes())}</p>
                                    </div>
                                    {#if !isEmptyOrSpaces(stream.image_name)}
                                      <img src="/img/schedule/{stream.image_name}" alt={stream.image_name} class="w-60 rounded-xl h-36"/>
                                    {/if}
                                </div>
                            </a>
                            <div class="flex flex-col">
                                <button class="bg-red-600 py-1 px-2 mx-2 my-3 rounded-xl cursor-pointer h-full text-white" onclick={() => {
                                    removeStream(stream);
                                    next_streams.splice(index, 1);
                                    sortStreams();
                                }}>Delete Stream</button>
                                {#if stream.id}
                                    <button class="bg-blue-600 py-4 px-2 mx-2 my-3 rounded-xl cursor-pointer h-full text-white" onclick={() => {
                                      menu = "editing";
                                      setTimeout(() => {
                                        force_update_edit(stream);
                                      }, 10);
                                    }}>Edit Stream</button>
                                {/if}
                            </div>
                          </div>
                      {/each}
                  </div>
          </div>
          <div class="w-full flex flex-col items-center justify-center px-2 py-5 my-5">
                  <div class="flex flex-row items-center">
                      <RadioOff/>
                      <p class="ml-3 text-2xl text-mocha-text">Done</p>
                  </div>
                  <div class="w-9/10">
                      {#each old_streams as stream, index}
                          <div class="flex flex-row items-center w-full h-auto">
                            <a href="https://www.twitch.tv/{stream.channel}" target="_blank" class="w-full mx-2">
                                <div class="past w-full flex flex-row items-center justify-center px-2 py-5 my-5 rounded-2xl border-4"
                                    >
                                    <div class="w-{!isEmptyOrSpaces(stream.image_name) ? "8/10" : "full"} h-auto text-mocha-text flex flex-col items-center justify-center mx-5 text-center">
                                        <p class="text-4xl">{stream.title}</p>
                                        <p class="text-3xl">{stream.category}</p>
                                        <p class="text-2xl">{getMonth(new Date(stream.time*1000).getMonth())} {new Date(stream.time*1000).getDate()} from {z(new Date(stream.time*1000).getHours())}:{z(new Date(stream.time*1000).getMinutes())} to {z(new Date((stream.time+stream.estimated_length*60)*1000).getHours())}:{z(new Date((stream.time+stream.estimated_length*60)*1000).getMinutes())}</p>
                                    </div>
                                    {#if !isEmptyOrSpaces(stream.image_name)}
                                      <img src="/img/schedule/{stream.image_name}" alt={stream.image_name} class="w-60 rounded-xl h-36"/>
                                    {/if}
                                </div>
                            </a>
                            <div class="flex flex-col">
                                <button class="bg-red-600 py-1 px-2 mx-2 rounded-xl cursor-pointer h-full text-white" onclick={() => {
                                    removeStream(stream);
                                    old_streams.splice(index, 1);
                                    sortStreams();
                                }}>Delete Stream</button>
                            </div>
                          </div>
                      {/each}
                  </div>
          </div>
        {:else}
            <div class="w-full h-full flex flex-row items-center justify-between mt-20">
                <div class="w-full h-full flex flex-col items-center justify-center mx-5">
                  <div class="w-120 h-full flex flex-col items-center justify-center">
                      <p class="text-4xl my-5">Add a new stream:</p>
                      <div
                          class="flex flex-row justify-between items-center w-full"
                      >
                          <label for="title">Title : </label>
                          <input
                              type="text"
                              placeholder="Stream Title"
                              id="title"
                              value=""
                              required
                              class="border-mocha-border border-2 rounded-xl my-1 p-1"
                          />
                      </div>
                      <div
                          class="flex flex-row justify-between items-center w-full"
                      >
                          <label for="category">Category : </label>
                          <input
                              type="text"
                              placeholder="Category from Twitch"
                              id="category"
                              value=""
                              required
                              class="border-mocha-border border-2 rounded-xl my-1 p-1"
                          />
                      </div>
                      <div
                          class="flex flex-row justify-between items-center w-full"
                      >
                          <label for="stream-time">Stream time : </label>
                          <input
                              type="datetime-local"
                              placeholder="Stream Time"
                              id="stream-time"
                              value=""
                              required
                              class="border-mocha-border border-2 rounded-xl my-1 p-1"
                          />
                      </div>
                      <div
                          class="flex flex-row justify-between items-center w-full"
                      >
                          <label for="duration"
                              >Estimated Duration (in minutes) :</label
                          >
                          <input
                              type="numeric"
                              placeholder="Estimated duration"
                              id="duration"
                              value=""
                              required
                              class="border-mocha-border border-2 rounded-xl my-1 p-1"
                          />
                      </div>
                      <div
                          class="flex flex-row justify-between items-center w-full"
                      >
                          <label for="image">Image name : </label>
                          <input
                              type="text"
                              placeholder="Image from /static/img"
                              id="image"
                              value=""
                              required
                              class="border-mocha-border border-2 rounded-xl my-1 p-1"
                          />
                      </div>
                      <div
                          class="flex flex-row justify-between items-center w-full"
                      >
                          <label for="channel">Channel name : </label>
                          <input
                              type="text"
                              placeholder="Twitch Username"
                              id="channel"
                              value=""
                              required
                              class="border-mocha-border border-2 rounded-xl my-1 p-1"
                          />
                      </div>
                  </div>
                  <div class="flex flex-col justify-center items-center mx-2">
                      <button
                          title="Add stream"
                          class="cursor-pointer px-3 py-1 bg-green-600 text-white rounded-2xl mt-2"
                          onclick={async () => {
                            await addStream();
                          }}
                          >Add stream</button
                      >
                      {#if message_added}
                          <p class="text-2xl text-mocha-green py-2">{message_added}</p>
                      {/if}
                  </div>
                </div>
                <div class="w-full h-full flex flex-col items-center justify-center mx-5">
                  <div class="w-120 h-full flex flex-col items-center justify-center">
                      <p class="text-4xl my-5">Edit a stream:</p>
                      <div
                          class="flex flex-row justify-between items-center w-full"
                      >
                          <label for="edit_stream">Stream : </label>
                          <select
                              value=""
                              name="edit_stream"
                              id="edit_stream"
                              class="text-center text-xl border-2 border-mocha-border w-80 rounded-full mx-2"
                              onchange={update_edit}
                          >
                              {#each next_streams as stream}
                                  {#if stream.id}
                                      <option id="{stream.id ? stream.id : `${stream.channel}_${stream.category}_${stream.title}`}" value="{stream.channel}_{stream.category}_{stream.title}">{stream.channel} | {stream.category} - {stream.title}</option>
                                  {/if}
                              {/each}
                          </select>
                      </div>
                        <div
                            class="flex flex-row justify-between items-center w-full"
                        >
                            <label for="edit_title">Title : </label>
                            <input
                                type="text"
                                placeholder="Stream Title"
                                id="edit_title"
                                value=""
                                required
                                class="border-mocha-border border-2 rounded-xl my-1 p-1"
                            />
                        </div>
                        <div
                            class="flex flex-row justify-between items-center w-full"
                        >
                            <label for="edit_category">Category : </label>
                            <input
                                type="text"
                                placeholder="Category from Twitch"
                                id="edit_category"
                                value=""
                                required
                                class="border-mocha-border border-2 rounded-xl my-1 p-1"
                            />
                        </div>
                        <div
                            class="flex flex-row justify-between items-center w-full"
                        >
                            <label for="edit_stream-time">Stream time : </label>
                            <input
                                type="datetime-local"
                                placeholder="Stream Time"
                                id="edit_stream-time"
                                value=""
                                required
                                class="border-mocha-border border-2 rounded-xl my-1 p-1"
                            />
                        </div>
                        <div
                            class="flex flex-row justify-between items-center w-full"
                        >
                            <label for="edit_duration"
                                >Estimated Duration (in minutes) :</label
                            >
                            <input
                                type="numeric"
                                placeholder="Estimated duration"
                                id="edit_duration"
                                value=""
                                required
                                class="border-mocha-border border-2 rounded-xl my-1 p-1"
                            />
                        </div>
                        <div
                            class="flex flex-row justify-between items-center w-full"
                        >
                            <label for="edit_image">Image name : </label>
                            <input
                                type="text"
                                placeholder="Image from /static/img"
                                id="edit_image"
                                value=""
                                required
                                class="border-mocha-border border-2 rounded-xl my-1 p-1"
                            />
                        </div>
                        <div
                            class="flex flex-row justify-between items-center w-full"
                        >
                            <label for="edit_channel">Channel name : </label>
                            <input
                                type="text"
                                placeholder="Twitch Username"
                                id="edit_channel"
                                value=""
                                required
                                class="border-mocha-border border-2 rounded-xl my-1 p-1"
                            />
                        </div>
                      </div>
                      <div class="flex flex-col justify-center items-center mx-2">
                          <button
                              title="Edit stream"
                              class="cursor-pointer px-3 py-1 bg-green-600 text-white rounded-2xl mt-2"
                              onclick={async () => {
                                await editStream();
                              }}
                              >Edit stream</button
                          >
                          {#if message_edited}
                              <p class="text-2xl text-mocha-green py-2">{message_edited}</p>
                          {/if}
                      </div>
                </div>
            </div>
        {/if}
    </div>
</div>
