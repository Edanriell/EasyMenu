import { Component, inject } from "@angular/core";
import { TitleComponent } from "./title.component";
import { TitleService } from "./title.service";
import { TableList } from "./table-list/table-list";

@Component({
	selector: "app-root",
	imports: [TitleComponent, TableList],
	templateUrl: "./app.html",
	styleUrl: "./app.scss"
})
export class App {
	private readonly titleService = inject(TitleService);
	protected readonly title = this.titleService.title;

	constructor() {
		this.titleService.setTitle("Easy Menu");
	}
}
